import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { LOCALES } from "../src/lib/locales.ts";

const DIST = fileURLToPath(new URL("../dist/", import.meta.url));
const OG_IMAGE_FILE = fileURLToPath(new URL("../public/og.jpg", import.meta.url));
const SITE_URL = process.env.SITE_URL;
const SKIPPED_PAGES = new Set(["404.html"]);
const MULTIPLE_ALLOWED = new Set(["og:locale:alternate", "generator"]);
const SCHEMA_TYPES_WITH_LANGUAGE = new Set(["WebSite", "TechArticle", "SoftwareSourceCode"]);
const URL_FIELDS = new Set(["url", "item", "@id", "codeRepository", "license"]);
const TAG_NAME_PATTERN = /^<(meta|link|title|script)\b/i;
const ATTRIBUTE_PATTERN = /([^\s=/>]+)(?:=("[^"]*"|'[^']*'|[^\s>]+))?/g;

interface Tag {
  name: string;
  attrs: Map<string, string>;
  content: string;
}

function decode(value: string): string {
  return value
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");
}

function parseAttributes(source: string): Map<string, string> {
  const attrs = new Map<string, string>();
  for (const match of source.matchAll(ATTRIBUTE_PATTERN)) {
    attrs.set(match[1].toLowerCase(), decode((match.at(2) ?? "").replace(/^(["'])(.*)\1$/s, "$2")));
  }
  return attrs;
}

/** The index of the `>` that closes the tag starting at `start`, ignoring any inside quotes. */
function tagEnd(html: string, start: number): number {
  let quote = "";
  for (let index = start; index < html.length; index += 1) {
    const char = html[index];
    if (quote !== "") {
      if (char === quote) quote = "";
    } else if (char === '"' || char === "'") quote = char;
    else if (char === ">") return index;
  }
  return html.length;
}

function parseHead(html: string): Tag[] {
  const head = /<head[\s>][\s\S]*?<\/head>/i.exec(html)?.[0] ?? "";
  const lowerCased = head.toLowerCase();
  const tags: Tag[] = [];
  let position = head.indexOf("<");
  while (position !== -1) {
    const name = TAG_NAME_PATTERN.exec(head.slice(position, position + 8))?.[1].toLowerCase();
    if (name === undefined) {
      position = head.indexOf("<", position + 1);
      continue;
    }
    const end = tagEnd(head, position);
    const attrs = parseAttributes(head.slice(position + name.length + 1, end));
    const isText = name === "title" || name === "script";
    const close = isText ? lowerCased.indexOf(`</${name}>`, end) : -1;
    const content = close === -1 ? "" : head.slice(end + 1, close);
    tags.push({ name, attrs, content });
    position = head.indexOf("<", Math.max(end, close) + 1);
  }
  return tags;
}

function listPages(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return listPages(path);
    return entry.name.endsWith(".html") ? [path] : [];
  });
}

function metaContent(tags: Tag[], key: string): string | undefined {
  return tags
    .find(
      (tag) =>
        tag.name === "meta" && (tag.attrs.get("property") === key || tag.attrs.get("name") === key),
    )
    ?.attrs.get("content");
}

function checkBasics(tags: Tag[], body: string, fail: (message: string) => void): void {
  const titles = tags.filter((tag) => tag.name === "title");
  if (titles.length !== 1) fail(`expected one <title>, found ${String(titles.length)}`);
  if (titles.every((title) => title.content.trim() === "")) fail("empty <title>");
  if ((metaContent(tags, "description") ?? "").trim() === "") fail("missing or empty description");
  const headings = body.match(/<h1[\s>]/gi)?.length ?? 0;
  if (headings !== 1) fail(`expected one <h1>, found ${String(headings)}`);
}

function checkDuplicates(tags: Tag[], fail: (message: string) => void): void {
  const seen = new Set<string>();
  for (const tag of tags) {
    if (tag.name !== "meta") continue;
    const key = tag.attrs.get("property") ?? tag.attrs.get("name") ?? tag.attrs.get("http-equiv");
    if (key === undefined || MULTIPLE_ALLOWED.has(key)) continue;
    if (seen.has(key)) fail(`duplicate <meta> for \`${key}\``);
    seen.add(key);
  }
  const canonicals = tags.filter((tag) => tag.attrs.get("rel") === "canonical").length;
  if (canonicals > 1) fail(`${String(canonicals)} canonical links`);
}

async function checkSocialImage(tags: Tag[], fail: (message: string) => void): Promise<void> {
  const image = metaContent(tags, "og:image") ?? "";
  if (image === "") fail("missing og:image");
  if ((metaContent(tags, "twitter:image") ?? "") === "") fail("missing twitter:image");
  if ((metaContent(tags, "og:image:alt") ?? "") === "") fail("missing og:image:alt");
  const { width, height } = await sharp(OG_IMAGE_FILE).metadata();
  if (metaContent(tags, "og:image:width") !== String(width))
    fail("og:image:width is not the image width");
  if (metaContent(tags, "og:image:height") !== String(height))
    fail("og:image:height is not the image height");
}

function checkSiteUrlTags(tags: Tag[], fail: (message: string) => void): void {
  if (SITE_URL === undefined) return;
  const origin = new URL(SITE_URL).origin;
  const canonical = tags.find((tag) => tag.attrs.get("rel") === "canonical")?.attrs.get("href");
  if (canonical === undefined) fail("missing canonical link");
  else if (!canonical.startsWith(`${origin}/`))
    fail(`canonical \`${canonical}\` is outside SITE_URL`);
  const languages = new Set(
    tags
      .filter((tag) => tag.attrs.get("rel") === "alternate")
      .map((tag) => tag.attrs.get("hreflang")),
  );
  for (const code of [...LOCALES.map((locale) => locale.code), "x-default"]) {
    if (!languages.has(code)) fail(`missing hreflang \`${code}\``);
  }
}

function collectUrlProblems(value: unknown, path: string, problems: string[]): void {
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      collectUrlProblems(item, `${path}[${String(index)}]`, problems);
    });
  } else if (typeof value === "object" && value !== null) {
    for (const [key, inner] of Object.entries(value)) {
      if (URL_FIELDS.has(key) && typeof inner === "string" && !/^https?:\/\//.test(inner)) {
        problems.push(`\`${path}.${key}\` is not an absolute URL`);
      }
      collectUrlProblems(inner, `${path}.${key}`, problems);
    }
  }
}

function parseJsonLd(
  content: string,
  fail: (message: string) => void,
): Record<string, unknown> | undefined {
  let data: unknown;
  try {
    data = JSON.parse(content);
  } catch {
    fail("JSON-LD is not valid JSON");
    return undefined;
  }
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    fail("JSON-LD is not an object");
    return undefined;
  }
  return data as Record<string, unknown>;
}

function checkJsonLd(tags: Tag[], isHome: boolean, fail: (message: string) => void): void {
  const types = new Set<string>();
  for (const script of tags.filter((tag) => tag.attrs.get("type") === "application/ld+json")) {
    const data = parseJsonLd(script.content, fail);
    if (data === undefined) continue;
    const type = data["@type"];
    if (data["@context"] !== "https://schema.org" || typeof type !== "string") {
      fail("JSON-LD needs `@context` https://schema.org and a string `@type`");
      continue;
    }
    types.add(type);
    if (SCHEMA_TYPES_WITH_LANGUAGE.has(type) && typeof data.inLanguage !== "string") {
      fail(`JSON-LD ${type} has no \`inLanguage\``);
    }
    const problems: string[] = [];
    collectUrlProblems(data, type, problems);
    problems.forEach(fail);
  }
  const required = isHome ? ["WebSite", "Organization"] : ["BreadcrumbList", "TechArticle"];
  for (const type of required) {
    if (!types.has(type)) fail(`missing JSON-LD ${type}`);
  }
}

const problems: string[] = [];
const titlesByLocale = new Map<string, Map<string, string[]>>();
const pages = listPages(DIST).filter((path) => !SKIPPED_PAGES.has(relative(DIST, path)));
let checked = 0;

for (const path of pages) {
  const html = readFileSync(path, "utf8");
  if (/<meta[^>]+http-equiv=["']?refresh/i.test(html)) continue;
  checked += 1;
  const page = relative(DIST, path).split(sep).join("/");
  const fail = (message: string) => problems.push(`${page}: ${message}`);
  const tags = parseHead(html);
  const body = html.slice(html.search(/<\/head>/i));
  const [locale = "", ...rest] = page.split("/");

  checkBasics(tags, body, fail);
  checkDuplicates(tags, fail);
  await checkSocialImage(tags, fail);
  checkSiteUrlTags(tags, fail);
  checkJsonLd(tags, rest.join("/") === "index.html", fail);

  const title = tags.find((tag) => tag.name === "title")?.content.trim() ?? "";
  const titles = titlesByLocale.get(locale) ?? new Map<string, string[]>();
  titles.set(title, [...(titles.get(title) ?? []), page]);
  titlesByLocale.set(locale, titles);
}

for (const titles of titlesByLocale.values()) {
  for (const [title, duplicates] of titles) {
    if (duplicates.length > 1) {
      problems.push(`duplicate title \`${title}\`: ${duplicates.join(", ")}`);
    }
  }
}

if (SITE_URL !== undefined && !existsSync(join(DIST, "sitemap-index.xml"))) {
  problems.push("sitemap-index.xml is missing although SITE_URL is set");
}

if (checked === 0) problems.push("no pages found in dist/; run `npm run build` first");

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(
  `seo: ok (${String(checked)} pages, ${SITE_URL === undefined ? "no SITE_URL" : "SITE_URL set"})`,
);

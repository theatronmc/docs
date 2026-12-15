import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { listDocsFiles, readScalar, SOURCE_LOCALE, TRANSLATED_LOCALES } from "./docs-content.ts";

const DIST = fileURLToPath(new URL("../dist/", import.meta.url));
const LINK = /\]\(([^)\s]+)\)/g;
const MDX_PLUMBING = /(?:^import\s)|(?:<MediaPlaceholder)/m;
const CODE_FENCE = /^(```|~~~)[\s\S]*?^\1/gm;
const OTHER_LANGUAGES = "## Other languages";

interface Expected {
  slug: string;
  title: string;
}

const problems: string[] = [];

function read(path: string): string | undefined {
  const file = join(DIST, path);
  if (!existsSync(file)) {
    problems.push(`dist/${path}: missing (run the build first)`);
    return undefined;
  }
  const text = readFileSync(file, "utf8");
  if (MDX_PLUMBING.test(text.replace(CODE_FENCE, "")))
    problems.push(`dist/${path}: contains MDX plumbing`);
  return text;
}

function expectedPages(locale: string): Expected[] {
  return listDocsFiles()
    .filter((file) => file.locale === locale && !file.pagePath.startsWith("index."))
    .map((file) => ({
      slug: file.pagePath.replace(/\.mdx?$/, ""),
      title: readScalar(file.frontmatter, "title") ?? "",
    }));
}

function distPathOf(url: string): string {
  const path = url.replace(/^https?:\/\/[^/]+/, "");
  return path.endsWith("/") ? `${path}index.html` : path;
}

function checkIndex(locale: string, file: string): void {
  const text = read(file);
  if (text === undefined) return;
  const [pages = "", others = ""] = text.split(OTHER_LANGUAGES);
  if (others === "") problems.push(`dist/${file}: no "${OTHER_LANGUAGES}" section`);

  const listed = [...pages.matchAll(LINK)].map((match) => distPathOf(match[1]));
  const expected = expectedPages(locale).map(({ slug }) => `/${locale}/${slug}.md`);
  for (const path of expected.filter((candidate) => !listed.includes(candidate))) {
    problems.push(`dist/${file}: no entry for ${path}`);
  }
  const entries = listed.filter((path) => path.endsWith(".md"));
  if (entries.length !== expected.length) {
    problems.push(
      `dist/${file}: ${String(entries.length)} page entries, expected ${String(expected.length)}`,
    );
  }
  for (const url of [...text.matchAll(LINK)].map((match) => distPathOf(match[1]))) {
    if (!existsSync(join(DIST, url))) problems.push(`dist/${file}: ${url} is not in dist`);
  }
}

function checkFull(locale: string, file: string): void {
  const text = read(file);
  if (text === undefined) return;
  const headings = new Set(text.split("\n").filter((line) => line.startsWith("## ")));
  for (const { title } of expectedPages(locale)) {
    if (!headings.has(`## ${title}`)) problems.push(`dist/${file}: no "## ${title}" section`);
  }
}

checkIndex(SOURCE_LOCALE, "llms.txt");
checkFull(SOURCE_LOCALE, "llms-full.txt");
for (const locale of [SOURCE_LOCALE, ...TRANSLATED_LOCALES]) {
  checkIndex(locale, `${locale}/llms.txt`);
  checkFull(locale, `${locale}/llms-full.txt`);
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("llms: ok");

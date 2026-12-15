import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const SOURCE_LOCALE = "en";
export const TRANSLATED_LOCALES = ["it", "de", "fr", "es"] as const;
export const CONTENT_ROOT = fileURLToPath(new URL("../src/content/docs/", import.meta.url));

export interface DocsFile {
  locale: string;
  /** Path below the locale folder, for example `self-hosting/install.md`. */
  pagePath: string;
  /** Path below the content root, for example `en/self-hosting/install.md`. */
  contentPath: string;
  absolutePath: string;
  frontmatter: string;
  body: string;
}

const HASH_IGNORED_KEYS = new Set(["sidebar", "verifiedAgainst", "sourceHash"]);
const FRONTMATTER_PATTERN = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/;
const TOP_LEVEL_KEY_PATTERN = /^([A-Za-z0-9_-]+):/;

export function splitFrontmatter(text: string): { frontmatter: string; body: string } {
  const match = FRONTMATTER_PATTERN.exec(text);
  if (match === null) {
    throw new Error("missing frontmatter");
  }
  return { frontmatter: match[1], body: match[2] };
}

export function readScalar(frontmatter: string, key: string): string | undefined {
  for (const line of frontmatter.split("\n")) {
    const match = TOP_LEVEL_KEY_PATTERN.exec(line);
    if (match?.[1] !== key) continue;
    const value = line
      .slice(key.length + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    return value === "" ? undefined : value;
  }
  return undefined;
}

export function listDocsFiles(): DocsFile[] {
  return readdirSync(CONTENT_ROOT, { recursive: true, encoding: "utf8" })
    .filter((entry) => /\.mdx?$/.test(entry))
    .sort((a, b) => a.localeCompare(b))
    .map((contentPath) => {
      const [locale = "", ...rest] = contentPath.split("/");
      const absolutePath = join(CONTENT_ROOT, contentPath);
      const { frontmatter, body } = splitFrontmatter(readFileSync(absolutePath, "utf8"));
      return { locale, pagePath: rest.join("/"), contentPath, absolutePath, frontmatter, body };
    });
}

/**
 * Fingerprint of the translatable content of a source page: the frontmatter without bookkeeping
 * keys, plus the body. A translation records it as `sourceHash` and goes stale when it changes.
 */
export function sourceHashOf(file: DocsFile): string {
  const kept: string[] = [];
  let skipping = false;
  for (const line of file.frontmatter.split("\n")) {
    const key = TOP_LEVEL_KEY_PATTERN.exec(line)?.[1];
    if (key !== undefined) skipping = HASH_IGNORED_KEYS.has(key);
    if (!skipping) kept.push(line);
  }
  const normalized = `${kept.join("\n")}\n---\n${file.body.trim()}\n`;
  return createHash("sha256").update(normalized).digest("hex").slice(0, 12);
}

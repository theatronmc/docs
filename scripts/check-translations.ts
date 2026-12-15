import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  CONTENT_ROOT,
  listDocsFiles,
  readScalar,
  SOURCE_LOCALE,
  sourceHashOf,
  TRANSLATED_LOCALES,
  type DocsFile,
} from "./docs-content.ts";

const files = listDocsFiles();
const sources = new Map(
  files.filter((file) => file.locale === SOURCE_LOCALE).map((file) => [file.pagePath, file]),
);

function stampFrontmatterKey(text: string, key: string, value: string): string {
  const line = `${key}: ${value}`;
  const existing = new RegExp(`^${key}:.*$`, "m");
  if (existing.test(text)) return text.replace(existing, line);
  return text.replace(/\n---\n/, `\n${line}\n---\n`);
}

function stamp(contentPaths: string[]): void {
  if (contentPaths.length === 0) {
    console.error("usage: check-translations.ts --stamp <locale>/<page path>...");
    process.exit(2);
  }
  for (const contentPath of contentPaths) {
    const file = files.find((candidate) => candidate.contentPath === contentPath);
    const source = file === undefined ? undefined : sources.get(file.pagePath);
    if (file === undefined || file.locale === SOURCE_LOCALE || source === undefined) {
      console.error(`${contentPath}: not a translation of an existing ${SOURCE_LOCALE} page`);
      process.exit(2);
    }
    let text = readFileSync(file.absolutePath, "utf8");
    text = stampFrontmatterKey(text, "sourceHash", sourceHashOf(source));
    const revision = readScalar(source.frontmatter, "verifiedAgainst");
    if (revision !== undefined) text = stampFrontmatterKey(text, "verifiedAgainst", revision);
    writeFileSync(join(CONTENT_ROOT, contentPath), text);
    console.log(`stamped ${contentPath}`);
  }
}

function verify(): void {
  const problems: string[] = [];
  const translated = new Map<string, number>();

  for (const file of files) {
    if (file.locale === SOURCE_LOCALE) continue;
    const fail = (message: string) => problems.push(`${file.contentPath}: ${message}`);
    if (!(TRANSLATED_LOCALES as readonly string[]).includes(file.locale)) {
      fail(`unknown locale folder \`${file.locale}\``);
      continue;
    }
    const source: DocsFile | undefined = sources.get(file.pagePath);
    if (source === undefined) {
      fail(`no ${SOURCE_LOCALE} page at \`${file.pagePath}\``);
      continue;
    }
    translated.set(file.locale, (translated.get(file.locale) ?? 0) + 1);

    const recorded = readScalar(file.frontmatter, "sourceHash");
    if (recorded === undefined) {
      fail(
        "missing `sourceHash`; review the translation, then run `npm run check:translations -- --stamp " +
          file.contentPath +
          "`",
      );
    } else if (recorded !== sourceHashOf(source)) {
      fail(
        `stale: the ${SOURCE_LOCALE} page changed. Update the translation, then run \`npm run check:translations -- --stamp ${file.contentPath}\``,
      );
    }

    const sourceRevision = readScalar(source.frontmatter, "verifiedAgainst");
    if (
      sourceRevision !== undefined &&
      readScalar(file.frontmatter, "verifiedAgainst") !== sourceRevision
    ) {
      fail(`\`verifiedAgainst\` must match the ${SOURCE_LOCALE} page (${sourceRevision})`);
    }
  }

  if (problems.length > 0) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  const coverage = TRANSLATED_LOCALES.map(
    (locale) => `${locale} ${String(translated.get(locale) ?? 0)}/${String(sources.size)}`,
  );
  console.log(
    `translations: ok (${coverage.join(", ")}; untranslated pages fall back to ${SOURCE_LOCALE})`,
  );
}

const args = process.argv.slice(2);
if (args[0] === "--stamp") stamp(args.slice(1));
else verify();

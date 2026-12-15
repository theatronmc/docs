import { listDocsFiles, readScalar, SOURCE_LOCALE } from "./docs-content.ts";

/** Sections whose English pages describe commands, so each must say which Core revision it was checked against. */
const VERIFIED_SECTIONS = ["self-hosting"];
const MAX_DESCRIPTION_LENGTH = 160;
const KEBAB_SEGMENT = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const BARE_MARKER = /\b(TODO|FIXME|XXX)\b/;

const problems: string[] = [];

for (const file of listDocsFiles()) {
  const fail = (message: string) => problems.push(`${file.contentPath}: ${message}`);

  const segments = file.pagePath.replace(/\.mdx?$/, "").split("/");
  if (!segments.every((segment) => KEBAB_SEGMENT.test(segment))) {
    fail("file and folder names must be kebab-case");
  }

  if (readScalar(file.frontmatter, "title") === undefined) fail("missing `title`");
  const description = readScalar(file.frontmatter, "description");
  if (description === undefined) fail("missing `description`");
  else if (description.length > MAX_DESCRIPTION_LENGTH) {
    fail(
      `\`description\` is ${String(description.length)} characters; the limit is ${String(MAX_DESCRIPTION_LENGTH)}`,
    );
  }

  if (BARE_MARKER.test(file.frontmatter) || BARE_MARKER.test(file.body)) {
    fail(
      "TODO, FIXME and XXX do not belong in published pages; mark proposed behavior as proposed instead",
    );
  }

  const needsRevision =
    file.locale === SOURCE_LOCALE &&
    VERIFIED_SECTIONS.some((section) => file.pagePath.startsWith(`${section}/`));
  if (needsRevision && readScalar(file.frontmatter, "verifiedAgainst") === undefined) {
    fail("missing `verifiedAgainst` (the Core revision this guide was checked against)");
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("content: ok");

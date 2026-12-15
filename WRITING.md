# Writing standards

Rules marked **[lint]** fail a check; the rest are enforced in review. `npm run gate` runs all of
them.

## Frontmatter

- Every page has a `title` and a `description` of at most 160 characters. **[lint]** `check:content`
- Guides under `self-hosting/` record the Core revision they were checked against in
  `verifiedAgainst`. Give the revision, never a branch name. **[lint]** `check:content`
- Put the page order in `sidebar.order`; the section menus are generated from their folders.
- The body has no level-one heading: the `title` is the page heading. **[lint]** markdownlint

## Files and links

- File and folder names are kebab-case. **[lint]** `check:content`
- Internal links start with the locale: `/en/self-hosting/install/`. A link to a missing page or
  anchor fails the build, and so does a link from one locale to another. **[lint]** links validator
- Fenced code blocks name their language. **[lint]** markdownlint
- Link to versioned source on GitHub instead of copying a command or API shape you did not run.

## Voice and wording

- Write to the reader in the imperative and in short sentences. Start a step with the verb.
- Do not call a step easy. These words are errors in English: just, simply, easy, easily, obviously,
  trivial, of course, please note. **[lint]** Vale
- Headings use sentence case. **[lint]** Vale, English
- Write product names as the vendor does: Theatron, Minecraft, LuckPerms, Kotlin, Gradle, GitHub,
  Docker, PostgreSQL. The hosted product is Theatron Cloud, never Apeyron Cloud. Inline code and URLs are exempt. **[lint]** Vale, every language
- Mark behavior that is not released as proposed. Name the Theatron version and the Minecraft
  target whenever compatibility matters.
- No TODO, FIXME or XXX in published pages. **[lint]** `check:content`

## Screenshots and videos

Pages for players and server owners show the steps. Add a `MediaPlaceholder` where a screenshot, GIF or video would help, and
give the page an `.mdx` extension:

```mdx
import MediaPlaceholder from "../../../../components/MediaPlaceholder.astro";

<MediaPlaceholder
  kind="screenshot"
  title="What the image shows."
  file="src/assets/media/page-step.png"
/>
```

Replace the block with `![Alt text](../../../../assets/media/page-step.png)` once the file exists. Write alt text that
describes what the reader should notice.

A placeholder renders nothing, so it never shows on the published page. Set `PUBLIC_SHOW_MEDIA_PLACEHOLDERS=true` when
you run `npm run dev` to see where media is still missing.

## Translations

- English is the source. Translate the whole page: title, description, body and navigation text.
- Keep these as they appear in the product, in every language: Theatron, Studio, Flow, Paper,
  Community preview, interface labels in bold, commands, file paths and code.
- A translation must have the same structure as the English page, with the same headings in the
  same order, so anchors and screenshots line up.
- After translating, run `npm run check:translations -- --stamp <locale>/<page>`. **[lint]** A
  translation without a current `sourceHash` fails.
- Do not translate a page you cannot review in that language. The English page is shown instead,
  with a notice.

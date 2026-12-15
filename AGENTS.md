# Theatron docs

Documentation site for Theatron, built with Astro Starlight. Pages are Markdown or MDX in five
languages: English is the source, and `it`, `de`, `fr` and `es` are translations.

Use Node.js 24 (`.nvmrc`) and npm. `npm install` also points git at `.githooks/`.

## Commands

| Command                                                 | What it does                                                                        |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `npm run dev`                                           | Local site with hot reload.                                                         |
| `npm run build`                                         | Static build in `dist/`. Fails on a broken internal link or anchor.                 |
| `npm run gate`                                          | Every check below plus the build. CI runs exactly this.                             |
| `npm run format` / `format:check`                       | Prettier (`.astro`, TypeScript, CSS, Markdown, MDX, JSON, YAML).                    |
| `npm run lint`                                          | ESLint with zero warnings: TypeScript (strict, type-checked), Astro, accessibility. |
| `npm run lint:css`                                      | Stylelint for CSS and Astro `<style>` blocks.                                       |
| `npm run typecheck`                                     | `astro check`: Astro files, content schema, TypeScript.                             |
| `npm run lint:content`                                  | markdownlint on pages and root Markdown.                                            |
| `npm run check:content`                                 | Required frontmatter, file names, no task markers, `verifiedAgainst` on guides.     |
| `npm run check:translations`                            | Every translation has an English source and a current `sourceHash`.                 |
| `npm run spell`                                         | cspell, with the Italian, German, French and Spanish dictionaries per locale.       |
| `npm run lint:prose`                                    | Vale: terminology for every language, plus style rules for English. Needs `vale`.   |
| `npm run check:dead-code`                               | knip: unused files, exports and dependencies.                                       |
| `npm run check:seo`                                     | Scans `dist/` for titles, descriptions, one h1, og:image, JSON-LD, canonical tags.  |
| `npm run check:translations -- --stamp <locale>/<page>` | Record that a translation matches the current English page.                         |
| `npm run check:llms`                                    | Checks the generated `llms.txt` files in `dist/`. Run it after `npm run build`.     |

The pre-commit hook runs the checks that apply to the staged files. Bypass it with `--no-verify`
only when the user asks.

## Layout

```text
src/content/docs/<locale>/   pages; the folder name is the locale
src/content/i18n/            Starlight interface string overrides
src/assets/, public/         images and the favicon
src/pages/, src/lib/llms*.ts  llms.txt, llms-full.txt and per-page Markdown endpoints
scripts/                     content and translation checks, Vale runner
.vale/styles/                prose rules (TheatronTerms for all locales, TheatronEnglish for en)
```

Navigation is configured in `astro.config.mjs`. The Self-hosting group is generated from its
folder, so a new page needs `sidebar.order` in its frontmatter and no config change.

## Files for AI systems

The build generates plain-text and Markdown versions of the pages from the `docs` collection, in
sidebar order. English is at the root and every locale has its own copy:

- `/llms.txt` and `/<locale>/llms.txt`: an index with one list per sidebar group.
- `/llms-full.txt` and `/<locale>/llms-full.txt`: every page as one Markdown document.
- `/<locale>/<page>.md`: one page as Markdown, next to the HTML page.

MDX imports, components and comments are removed, and links become absolute when `site` is set.
`src/lib/llms.ts` repeats the sidebar groups of `astro.config.mjs`: add a group there when you add
one to the sidebar, or the build fails with the page it cannot place. `check:llms` verifies the
output.

## Rules

Writing rules are in [`WRITING.md`](WRITING.md); the ones marked `[lint]` fail a check. Code rules
are enforced by ESLint and Stylelint:

- Dependencies are pinned to exact versions (`.npmrc` sets `save-exact`).
- TypeScript and config files are kebab-case. Astro components and layouts are PascalCase.
- A comment survives only when it explains a constraint the code cannot express: an external
  tool, platform or protocol. Commented-out code is an error. A task marker needs an issue, as in
  `TODO(#123)`; the other classic markers are not allowed.
- No baselines and no suppressions of rules that protect correctness. Fix the code.
- Never add secrets to `.npmrc` or any tracked file; read them from the environment.

## Translations

English is the source. A translated page lives at the same path under its locale folder and records
`sourceHash`, a fingerprint of the English title, description, body and other frontmatter. When the
English page changes, `check:translations` fails for every translation until it is updated and
stamped again. Pages without a translation fall back to English with Starlight's notice.

## Site URL and SEO

`SITE_URL` is the absolute address of the deployed site, for example `https://docs.example.com`.
`astro.config.mjs` reads it into `site`. Without it the build still passes, but it leaves out
everything that needs an absolute URL: canonical and hreflang links, the sitemap, the `Sitemap:`
line in `robots.txt`, and the URLs in the JSON-LD and in `og:image`. **A deploy must set
`SITE_URL`.** To inspect the full output locally, run
`SITE_URL=https://docs.example.test npm run build`; never commit that value.

- `src/lib/seo.ts`, applied from `src/route-data.ts`, completes each page head: `og:type`,
  `og:locale`, the social image and JSON-LD. Starlight already writes canonical, hreflang and
  `x-default`; do not add them again.
- `src/pages/robots.txt.ts` writes `robots.txt`. It allows all crawlers and names the AI crawlers.
- `public/og.jpg` is the social image, the same file as the landing page. If it changes, update
  its size in `src/lib/seo.ts`; `check:seo` fails when the two disagree.
- `check:seo` runs after the build in `gate`. Run it with `SITE_URL` set to also check canonical
  and hreflang links.
- Page dates come from git history, so a CI checkout needs `fetch-depth: 0`.

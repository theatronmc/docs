# Theatron documentation

This repository contains Theatron's documentation site, built with [Astro Starlight](https://starlight.astro.build/). It covers the product, self-hosting, world authoring, extensions, operations, and contributing.

The Community guide covers the source preview and a local Paper server. Each guide links to the Core revision it describes.

## Run locally

Use Node.js 24 and npm:

```sh
npm ci
npm run dev
```

The local address is printed by Astro. Run `npm run build` to check the static output in `dist/`.

## Quality checks

`npm run gate` runs every check that CI runs: formatting, ESLint, Stylelint, type checking,
Markdown and content checks, translation freshness, spelling, dead code, prose style with
[Vale](https://vale.sh/) (`brew install vale`) and the build with its link validation. A git hook
runs the checks that apply to your staged files. See [AGENTS.md](AGENTS.md) for each command and
[WRITING.md](WRITING.md) for the writing rules.

## Site URL

The deployed site lives at `https://docs.theatronmc.com`, and `.github/workflows/verify.yml` sets
`SITE_URL` to that address. For a local build set it yourself, for example `https://docs.example.com`.
Astro reads it as `site` and uses it for canonical and hreflang links, the sitemap, `robots.txt`,
the social image and structured data. Without it the site still builds, but those parts are left
out, so every deploy must set it. See [AGENTS.md](AGENTS.md) for what produces each part.

## Deploying

Every push to `main` runs the full gate with `SITE_URL` set, then publishes `dist/` to GitHub Pages. A
pull request runs the same gate and publishes nothing. One-time setup, done by an organization admin:

1. Verify `theatronmc.com` for the organization under Settings, Pages, Verified domains. GitHub shows a TXT record to add
   to the DNS zone.
2. Add a `CNAME` record named `docs` that points to `theatronmc.github.io.` in the DNS zone of `theatronmc.com`.
3. In the repository, open Settings, Pages. Set the source to GitHub Actions and the custom domain to
   `docs.theatronmc.com`. Turn on Enforce HTTPS once the certificate is ready.
4. After the first deploy, add the domain in Google Search Console and Bing Webmaster Tools and submit
   `https://docs.theatronmc.com/sitemap-index.xml`.

GitHub Pages cannot set response headers, and `/` redirects to `/en/` with a meta refresh, not a 301.

## Where content lives

- `src/content/docs/<locale>/` — documentation pages in Markdown or MDX. English (`en`) is the source; `it`, `de`, `fr` and `es` are translations.
- `astro.config.mjs` — Starlight navigation, branding, and social links.
- `src/lib/seo.ts`, `src/pages/robots.txt.ts` — search and social metadata, structured data and `robots.txt`.
- `public/og.jpg` — the social preview image, the same file as on the landing page.
- `src/assets/theatron-wordmark.webp` — the Theatron wordmark in the site header, copied from the landing page brand folder.
- `src/assets/theatron-mark.png` — the original Theatron mark. `public/favicon.png` is its favicon.

The [core repository](https://github.com/theatronmc/theatron) holds the application and versioned contracts. Documentation here describes those interfaces and links to their source.

## Related repositories

- [Core](https://github.com/theatronmc/theatron)
- [Launcher](https://github.com/theatronmc/launcher)
- [Relay](https://github.com/theatronmc/relay)
- [Extension template](https://github.com/theatronmc/extension-template)

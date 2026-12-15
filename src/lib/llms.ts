import { getCollection } from "astro:content";
import { cleanMdx } from "./llms-markdown";
import { LOCALES } from "./locales";

export type LocaleCode = (typeof LOCALES)[number]["code"];
type Labels = Record<LocaleCode, string>;

export interface LlmsPage {
  locale: LocaleCode;
  /** Path below the locale folder without extension, for example `self-hosting/install`. */
  slug: string;
  title: string;
  description: string;
  verifiedAgainst: string | undefined;
  body: string;
}

interface Group {
  label: Labels;
  members: { directory: string } | { slugs: readonly string[] };
}

const SITE_TITLE: Labels = {
  en: "Theatron Docs",
  it: "Documentazione Theatron",
  de: "Theatron-Dokumentation",
  fr: "Documentation Theatron",
  es: "Documentación de Theatron",
};

// The sidebar in astro.config.mjs cannot be imported, so its groups and labels are repeated here.
// The build fails when a page belongs to no group.
const GROUPS: readonly Group[] = [
  {
    label: { en: "Overview", it: "Panoramica", de: "Überblick", fr: "Aperçu", es: "Resumen" },
    members: { slugs: ["what-is-theatron", "project-status", "how-it-works"] },
  },
  {
    label: {
      en: "Getting started",
      it: "Per iniziare",
      de: "Erste Schritte",
      fr: "Premiers pas",
      es: "Primeros pasos",
    },
    members: { directory: "getting-started" },
  },
  {
    label: {
      en: "Creating worlds",
      it: "Creare mondi",
      de: "Welten erstellen",
      fr: "Créer des mondes",
      es: "Crear mundos",
    },
    members: { directory: "creating-worlds" },
  },
  {
    label: {
      en: "Managing servers",
      it: "Gestire i server",
      de: "Server verwalten",
      fr: "Gérer les serveurs",
      es: "Gestionar servidores",
    },
    members: { directory: "managing-servers" },
  },
  {
    label: { en: "Concepts", it: "Concetti", de: "Konzepte", fr: "Concepts", es: "Conceptos" },
    members: { directory: "concepts" },
  },
  {
    label: {
      en: "Self-hosting",
      it: "Self-hosting",
      de: "Selbst hosten",
      fr: "Auto-hébergement",
      es: "Autoalojamiento",
    },
    members: { directory: "self-hosting" },
  },
  {
    label: {
      en: "Extensions",
      it: "Estensioni",
      de: "Erweiterungen",
      fr: "Extensions",
      es: "Extensiones",
    },
    members: { directory: "extensions" },
  },
  {
    label: {
      en: "Troubleshooting",
      it: "Risoluzione dei problemi",
      de: "Fehlerbehebung",
      fr: "Dépannage",
      es: "Solución de problemas",
    },
    members: { slugs: ["troubleshooting"] },
  },
];

interface LocaleDocs {
  summary: string;
  groups: { label: string; pages: LlmsPage[] }[];
}

const collator = new Intl.Collator("en");

async function loadLocale(locale: LocaleCode): Promise<{ home: LlmsPage; pages: LlmsPage[] }> {
  const entries = await getCollection(
    "docs",
    ({ id }) => id === locale || id.startsWith(`${locale}/`),
  );
  const sortable = entries
    .filter(({ data }) => !data.sidebar.hidden)
    .map((entry) => ({
      order: entry.data.sidebar.order ?? Number.MAX_VALUE,
      page: {
        locale,
        slug: entry.id.slice(locale.length + 1),
        title: entry.data.title,
        description: entry.data.description ?? "",
        verifiedAgainst: entry.data.verifiedAgainst,
        body: entry.body ?? "",
      },
    }))
    .sort((a, b) => a.order - b.order || collator.compare(a.page.slug, b.page.slug))
    .map(({ page }) => page);
  const home = sortable.find(({ slug }) => slug === "");
  if (home === undefined) throw new Error(`The ${locale} documentation has no home page.`);
  return { home, pages: sortable.filter((page) => page !== home) };
}

async function loadDocs(locale: LocaleCode): Promise<LocaleDocs> {
  const { home, pages } = await loadLocale(locale);
  const groups = GROUPS.map(({ label, members }) => ({
    label: label[locale],
    pages:
      "directory" in members
        ? pages.filter(({ slug }) => slug.startsWith(`${members.directory}/`))
        : members.slugs.map((slug) => {
            const page = pages.find((candidate) => candidate.slug === slug);
            if (page === undefined) throw new Error(`${locale}/${slug} is missing.`);
            return page;
          }),
  }));
  const listed = new Set(groups.flatMap((group) => group.pages));
  const orphan = pages.find((page) => !listed.has(page));
  if (orphan !== undefined) {
    throw new Error(`${orphan.locale}/${orphan.slug} is in no group of src/lib/llms.ts.`);
  }
  return { summary: home.description, groups };
}

export async function listAllPages(): Promise<LlmsPage[]> {
  const docs = await Promise.all(LOCALES.map(({ code }) => loadDocs(code)));
  return docs.flatMap(({ groups }) => groups.flatMap((group) => group.pages));
}

export function textResponse(body: string, type: "text/plain" | "text/markdown"): Response {
  return new Response(body, { headers: { "Content-Type": `${type}; charset=utf-8` } });
}

function absolute(path: string, site: URL | undefined): string {
  return site === undefined ? path : new URL(path, site).href;
}

const pagePath = ({ locale, slug }: LlmsPage): string => `/${locale}/${slug}/`;
const markdownPath = ({ locale, slug }: LlmsPage): string => `/${locale}/${slug}.md`;

function pageHeader(page: LlmsPage, site: URL | undefined): string[] {
  const lines = [page.description, "", `Canonical URL: ${absolute(pagePath(page), site)}`];
  if (page.verifiedAgainst !== undefined) {
    lines.push(`Verified against Core revision ${page.verifiedAgainst}.`);
  }
  return lines;
}

/** One page as a standalone Markdown document. */
export function renderPage(page: LlmsPage, site: URL | undefined): string {
  const body = cleanMdx(page.body, { site });
  const header = [`# ${page.title}`, "", ...pageHeader(page, site)].join("\n");
  return `${header}\n\n${body}`;
}

function otherLanguages(current: LocaleCode, site: URL | undefined): string[] {
  const entries = LOCALES.filter(({ code }) => code !== current).flatMap(({ code, label }) => {
    const prefix = code === "en" ? "" : `/${code}`;
    const index = absolute(`${prefix}/llms.txt`, site);
    const full = absolute(`${prefix}/llms-full.txt`, site);
    return [`- [${label}](${index})`, `- [${label}, full text](${full})`];
  });
  return ["## Other languages", "", ...entries];
}

/** The `llms.txt` index: one list per sidebar group, then the other languages. */
export async function renderIndex(locale: LocaleCode, site: URL | undefined): Promise<string> {
  const { summary, groups } = await loadDocs(locale);
  const full = absolute(`/${locale}/llms-full.txt`, site);
  const lines = [
    `# ${SITE_TITLE[locale]}`,
    "",
    `> ${summary}`,
    "",
    `Full documentation in one file: [llms-full.txt](${full})`,
    "",
  ];
  for (const { label, pages } of groups) {
    lines.push(`## ${label}`, "");
    for (const page of pages) {
      lines.push(`- [${page.title}](${absolute(markdownPath(page), site)}): ${page.description}`);
    }
    lines.push("");
  }
  lines.push(...otherLanguages(locale, site), "");
  return lines.join("\n");
}

/** The `llms-full.txt` document: every page in sidebar order, titles as second-level headings. */
export async function renderFull(locale: LocaleCode, site: URL | undefined): Promise<string> {
  const { summary, groups } = await loadDocs(locale);
  const index = absolute(`/${locale}/llms.txt`, site);
  const parts = [`# ${SITE_TITLE[locale]}\n\n> ${summary}\n\nPage index: [llms.txt](${index})\n`];
  for (const page of groups.flatMap((group) => group.pages)) {
    const body = cleanMdx(page.body, { site, headingShift: 1 });
    parts.push(`## ${page.title}\n\n${pageHeader(page, site).join("\n")}\n\n${body}`);
  }
  return parts.join("\n");
}

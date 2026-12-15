import type { StarlightRouteData } from "@astrojs/starlight/route-data";

type Head = StarlightRouteData["head"];
type HeadEntry = Head[number];
type SidebarEntry = StarlightRouteData["sidebar"][number];
type JsonLd = Record<string, unknown>;
type Absolute = (path: string) => string | undefined;

const SITE_NAME = "Theatron Docs";
const PROJECT_STATUS_SLUG = "project-status";
const NOT_FOUND_ID = "404";

const OG_LOCALES = new Map([
  ["en", "en_US"],
  ["it", "it_IT"],
  ["de", "de_DE"],
  ["fr", "fr_FR"],
  ["es", "es_ES"],
]);

/** The landing page image. `scripts/check-seo.ts` checks these dimensions against the file. */
const OG_IMAGE = {
  path: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "The Theatron wordmark above a glowing green village at night, built from Minecraft-style blocks.",
};

const ORGANIZATION: JsonLd = {
  "@type": "Organization",
  name: "Theatron",
  sameAs: [
    "https://github.com/theatronmc",
    "https://discord.gg/theatronmc",
    "https://www.theatronmc.com/",
  ],
};

const SOURCE_CODE: JsonLd = {
  "@type": "SoftwareSourceCode",
  name: "Theatron",
  codeRepository: "https://github.com/theatronmc/theatron",
  license: "https://spdx.org/licenses/AGPL-3.0-only.html",
};

function metaKey({ tag, attrs }: HeadEntry): string | undefined {
  const key = attrs?.property ?? attrs?.name;
  return tag === "meta" && typeof key === "string" ? key : undefined;
}

function setMeta(head: Head, key: "name" | "property", id: string, content: string): void {
  const existing = head.find((entry) => metaKey(entry) === id);
  if (existing === undefined) head.push({ tag: "meta", attrs: { [key]: id, content } });
  else existing.attrs = { ...existing.attrs, content };
}

function addMetaOnce(head: Head, key: "name" | "property", id: string, content: string): void {
  if (!head.some((entry) => metaKey(entry) === id)) {
    head.push({ tag: "meta", attrs: { [key]: id, content } });
  }
}

function addLocaleTags(head: Head, lang: string): void {
  const current = OG_LOCALES.get(lang);
  if (current === undefined) return;
  setMeta(head, "property", "og:locale", current);
  if (head.some((entry) => entry.attrs?.property === "og:locale:alternate")) return;
  for (const alternate of OG_LOCALES.values()) {
    if (alternate !== current) {
      head.push({ tag: "meta", attrs: { property: "og:locale:alternate", content: alternate } });
    }
  }
}

function addImageTags(head: Head, absolute: Absolute): void {
  const image = absolute(OG_IMAGE.path) ?? OG_IMAGE.path;
  addMetaOnce(head, "property", "og:image", image);
  addMetaOnce(head, "property", "og:image:width", String(OG_IMAGE.width));
  addMetaOnce(head, "property", "og:image:height", String(OG_IMAGE.height));
  addMetaOnce(head, "property", "og:image:alt", OG_IMAGE.alt);
  addMetaOnce(head, "name", "twitter:image", image);
}

/** `JSON.stringify` leaves out the fields that are `undefined`, such as absolute URLs without a site. */
function jsonLd(data: JsonLd): HeadEntry {
  const content = JSON.stringify({ "@context": "https://schema.org", ...data });
  return {
    tag: "script",
    attrs: { type: "application/ld+json" },
    content: content.replaceAll("<", "\\u003c"),
  };
}

function firstHref(entry: SidebarEntry): string | undefined {
  return entry.type === "link" ? entry.href : entry.entries.map(firstHref).find(Boolean);
}

/** The sidebar groups that contain the current page, outermost first. */
function groupTrail(entries: SidebarEntry[]): SidebarEntry[] | undefined {
  for (const entry of entries) {
    if (entry.type === "link") {
      if (entry.isCurrent) return [];
      continue;
    }
    const inner = groupTrail(entry.entries);
    if (inner !== undefined) return [entry, ...inner];
  }
  return undefined;
}

function homePath(route: StarlightRouteData): string {
  return `/${route.locale ?? ""}/`;
}

function breadcrumbs(route: StarlightRouteData, pageUrl: string, absolute: Absolute): JsonLd {
  const groups = groupTrail(route.sidebar) ?? [];
  const trail = [
    { name: route.siteTitle, path: homePath(route) },
    ...groups.map((group) => ({ name: group.label, path: firstHref(group) })),
    { name: route.entry.data.title, path: pageUrl },
  ];
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, path }, index) => {
      const item = path === undefined ? undefined : absolute(path);
      return { "@type": "ListItem", position: index + 1, name, item };
    }),
  };
}

function website(route: StarlightRouteData, absolute: Absolute): JsonLd {
  return {
    "@type": "WebSite",
    name: SITE_NAME,
    inLanguage: route.entryMeta.lang,
    url: absolute(homePath(route)),
  };
}

function article(route: StarlightRouteData, pageUrl: string, absolute: Absolute): JsonLd {
  const { title, description } = route.entry.data;
  return {
    "@type": "TechArticle",
    headline: title,
    description,
    inLanguage: route.entryMeta.lang,
    url: absolute(pageUrl),
    dateModified: route.lastUpdated?.toISOString(),
    isPartOf: website(route, absolute),
  };
}

function sourceCode(route: StarlightRouteData): JsonLd {
  return { ...SOURCE_CODE, inLanguage: route.entryMeta.lang };
}

function markNotFound(route: StarlightRouteData): void {
  route.head = route.head.filter(
    ({ tag, attrs }) =>
      !(tag === "link" && (attrs?.rel === "canonical" || attrs?.rel === "alternate")) &&
      metaKey({ tag, attrs }) !== "og:url",
  );
  setMeta(route.head, "name", "robots", "noindex");
}

/** Complete the `<head>` that Starlight builds: social tags, locale tags and structured data. */
export function applySeoHead(
  route: StarlightRouteData,
  { site, url }: { site: URL | undefined; url: URL },
): void {
  const absolute: Absolute = (path) => (site === undefined ? undefined : new URL(path, site).href);
  const segments = url.pathname.split("/").filter(Boolean);
  const isNotFound = route.id === NOT_FOUND_ID;
  const isHome = !isNotFound && segments.length === 1;
  const { head } = route;

  setMeta(head, "property", "og:type", isHome || isNotFound ? "website" : "article");
  addLocaleTags(head, route.entryMeta.lang);
  addImageTags(head, absolute);

  if (isNotFound) {
    markNotFound(route);
    return;
  }

  if (isHome) {
    head.push(jsonLd(website(route, absolute)), jsonLd(ORGANIZATION));
    return;
  }

  head.push(
    jsonLd(breadcrumbs(route, url.pathname, absolute)),
    jsonLd(article(route, url.pathname, absolute)),
  );
  if (segments.slice(1).join("/") === PROJECT_STATUS_SLUG) head.push(jsonLd(sourceCode(route)));
}

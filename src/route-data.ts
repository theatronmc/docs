import { defineRouteMiddleware } from "@astrojs/starlight/route-data";
import { applySeoHead } from "./lib/seo";
import { sectionOfPath } from "./lib/sections";

/** Complete the page head, then show only the sidebar of the section that the page belongs to. */
export const onRequest = defineRouteMiddleware((context) => {
  const { starlightRoute } = context.locals;
  applySeoHead(starlightRoute, context);

  const current = sectionOfPath(context.url.pathname);
  if (current === undefined) return;

  type Entry = (typeof starlightRoute.sidebar)[number];
  const firstHref = (entry: Entry): string | undefined =>
    entry.type === "link" ? entry.href : entry.entries.map(firstHref).find(Boolean);
  const inSection = (href: string | undefined): boolean =>
    href !== undefined && sectionOfPath(href) === current;

  const entries = starlightRoute.sidebar.filter((entry) => inSection(firstHref(entry)));
  const only = entries.at(0);
  starlightRoute.sidebar = entries.length === 1 && only?.type === "group" ? only.entries : entries;
  const { prev, next } = starlightRoute.pagination;
  starlightRoute.pagination = {
    prev: prev !== undefined && inSection(prev.href) ? prev : undefined,
    next: next !== undefined && inSection(next.href) ? next : undefined,
  };
});

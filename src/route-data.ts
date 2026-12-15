import { defineRouteMiddleware } from "@astrojs/starlight/route-data";
import { sectionOfPath } from "./lib/sections";

/** Show only the sidebar of the section that the current page belongs to. */
export const onRequest = defineRouteMiddleware((context) => {
  const { starlightRoute } = context.locals;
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

export type SectionId = "docs" | "self-hosting" | "extensions";

export const SECTIONS = [
  {
    id: "docs",
    start: "getting-started/create-a-server",
    label: "theatron.sectionDocs",
    summary: "theatron.sectionDocsSummary",
  },
  {
    id: "self-hosting",
    start: "self-hosting/overview",
    label: "theatron.sectionSelfHosting",
    summary: "theatron.sectionSelfHostingSummary",
  },
  {
    id: "extensions",
    start: "extensions/overview",
    label: "theatron.sectionExtensions",
    summary: "theatron.sectionExtensionsSummary",
  },
] as const;

/** The section a page belongs to, from its path under the locale folder. The home page has none. */
export function sectionOfPath(pathname: string): SectionId | undefined {
  const page = pathname.split("/").filter(Boolean).at(1);
  if (page === undefined) return undefined;
  if (page === "self-hosting" || page === "extensions") return page;
  return "docs";
}

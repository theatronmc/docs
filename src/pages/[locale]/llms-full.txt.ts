import type { APIRoute } from "astro";
import { renderFull, textResponse, type LocaleCode } from "../../lib/llms";
import { LOCALES } from "../../lib/locales";

export function getStaticPaths() {
  return LOCALES.map(({ code }) => ({ params: { locale: code }, props: { locale: code } }));
}

export const GET: APIRoute<{ locale: LocaleCode }> = async ({ props, site }) =>
  textResponse(await renderFull(props.locale, site), "text/plain");

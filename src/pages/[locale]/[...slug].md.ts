import type { APIRoute } from "astro";
import { listAllPages, renderPage, textResponse, type LlmsPage } from "../../lib/llms";

export async function getStaticPaths() {
  return (await listAllPages()).map((page) => ({
    params: { locale: page.locale, slug: page.slug },
    props: { page },
  }));
}

export const GET: APIRoute<{ page: LlmsPage }> = ({ props, site }) =>
  textResponse(renderPage(props.page, site), "text/markdown");

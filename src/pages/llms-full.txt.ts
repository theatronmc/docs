import type { APIRoute } from "astro";
import { renderFull, textResponse } from "../lib/llms";

export const GET: APIRoute = async ({ site }) =>
  textResponse(await renderFull("en", site), "text/plain");

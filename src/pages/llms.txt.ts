import type { APIRoute } from "astro";
import { renderIndex, textResponse } from "../lib/llms";

export const GET: APIRoute = async ({ site }) =>
  textResponse(await renderIndex("en", site), "text/plain");

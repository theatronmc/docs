import { docsLoader, i18nLoader } from "@astrojs/starlight/loaders";
import { docsSchema, i18nSchema } from "@astrojs/starlight/schema";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        verifiedAgainst: z
          .string()
          .regex(/^[0-9a-f]{7,40}$/, "Use the Core revision the page was verified against.")
          .optional(),
        sourceHash: z
          .string()
          .regex(/^[0-9a-f]{12}$/, "Run `npm run check:translations -- --stamp <path>`.")
          .optional(),
      }),
    }),
  }),
  i18n: defineCollection({
    loader: i18nLoader(),
    schema: i18nSchema({
      extend: z.object({ "theatron.readingMinutes": z.string().optional() }),
    }),
  }),
};

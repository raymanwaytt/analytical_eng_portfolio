import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const roles = z.enum(["analyst", "analytics", "risk", "de"]);

// One MDX file per case study in src/content/work/. The file name is the URL slug.
const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/work" }),
  schema: z.object({
    title: z.string(),
    /** Short line under the title on the case-study page. */
    dek: z.string(),
    /** One-line result shown on the home and work cards. */
    result: z.string(),
    /** Meta description for search and link previews. */
    description: z.string(),
    kind: z.string(),
    /** "synthetic", "public" or "own": how readers should treat the data. */
    data: z.enum(["synthetic", "public", "own"]),
    dataNote: z.string(),
    stack: z.array(z.string()),
    repo: z.string().url(),
    order: z.number(),
    featured: z.boolean().default(true),
    /** Card and header colour: cobalt, tangerine, emerald, vermilion or butter. */
    accent: z.enum(["cobalt", "tangerine", "emerald", "vermilion", "butter"]),
    /** Which role filters this project answers to. */
    roles: z.array(roles),
    /** Headline figures, copied from the project's README. */
    stats: z.array(z.object({
      value: z.number(),
      label: z.string(),
      prefix: z.string().default(""),
      suffix: z.string().default(""),
      decimals: z.number().default(0),
    })),
    /** Stages for the clickable pipeline diagram. */
    pipeline: z.array(z.object({ name: z.string(), detail: z.string() })),
  }),
});

export const collections = { work };

import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One MDX file per case study in src/content/work/. The file name is the URL slug.
const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/work" }),
  schema: z.object({
    title: z.string(),
    /** Short line under the title on the case-study page. */
    dek: z.string(),
    /** One-line result shown in lists on the home and work pages. */
    result: z.string(),
    /** Meta description for search and link previews. */
    description: z.string(),
    kind: z.string(),
    /** "synthetic", "public" or "own": how honest readers should treat the data. */
    data: z.enum(["synthetic", "public", "own"]),
    dataNote: z.string(),
    stack: z.array(z.string()),
    repo: z.string().url(),
    /** Lower comes first. */
    order: z.number(),
    featured: z.boolean().default(true),
  }),
});

export const collections = { work };

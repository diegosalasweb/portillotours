import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const programas = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/programas" }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    image: z.string(),
    summary: z.string(),
    duration: z.string(),
    includes: z.array(z.string()),
    order: z.number(),
    supportImage: z.string().optional(),
  }),
});

export const collections = { programas };

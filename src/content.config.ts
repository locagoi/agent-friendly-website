import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

// Every repeatable content type on the site is a collection: a folder of
// Markdown files with a typed frontmatter schema. Adding content means
// adding a file and committing it — no admin panel, no database.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    author: z.string().default('Team'),
    tags: z.array(z.string()).default([]),
    publishedAt: z.coerce.date(),
  }),
})

export const collections = { blog }

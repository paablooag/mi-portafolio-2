import { defineCollection, z } from 'astro:content';

const postSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.date(),
  author: z.string().default('Pablo Alcalde García'),
  image: z.string().optional(),
  tags: z.array(z.string()),
  draft: z.boolean().default(false),
});

// Artículos en español (idioma por defecto)
const blog = defineCollection({
  type: 'content',
  schema: postSchema,
});

// Traducciones al inglés. Un artículo traducido usa el MISMO slug (nombre de archivo) que el original en español.
const blogEn = defineCollection({
  type: 'content',
  schema: postSchema,
});

export const collections = { blog, 'blog-en': blogEn };

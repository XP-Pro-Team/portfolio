import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: ({ image }) => {
    const screenshot = z.object({
      image: image(),
      alt: z.string().min(1),
      caption: z.string().min(1),
    });

    return z.object({
      title: z.string().min(1),
      category: z.string().min(1),
      summary: z.string().min(1),
      scope: z.string().min(1).optional(),
      technologies: z.array(z.string().min(1)).nonempty(),
      order: z.number().int().positive(),
      publish: z.boolean().default(false),
      featured: z.boolean().default(false),
      tone: z.enum(['amber', 'lavender', 'lime', 'charcoal', 'sand']),
      composition: z.enum(['mixed', 'portraits', 'wide']),
      visuals: z.array(screenshot).min(1).max(2),
      gallery: z.array(screenshot).default([]),
      galleryTitle: z.string().min(1).default('Screenshot gallery'),
    }).refine(({ composition, visuals }) => visuals.length === (composition === 'wide' ? 1 : 2), {
      path: ['visuals'],
      message: 'Wide covers require one image. Mixed and portrait covers require two.',
    });
  },
});

export const collections = { projects };

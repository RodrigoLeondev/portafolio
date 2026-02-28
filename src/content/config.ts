import { defineCollection, z } from 'astro:content';

const pages = defineCollection({
  schema: z.object({
    title: z.string().optional(),
    subtitle: z.string().optional(),
    description: z.string().optional(),
    textComplementary: z.string().optional(),   
    period: z.string().optional(),
    tasks: z.array(z.string()).optional(),
  }),
});

const experience = defineCollection({
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    period: z.string(),
    order: z.number(),
    tasks: z.array(z.string()),
  }),
});

const skills = defineCollection({
  schema: z.object({
    title: z.string(),
    order: z.number(),
    technologies: z.array(z.string()),
  }),
});

export const collections = {
  pages: pages,
  experience: experience,
  skills: skills,
};
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const materialTypes = [
  'Открытый урок',
  'Интегрированный урок',
  'Внеклассное мероприятие',
  'Рабочая программа',
  'Презентация',
] as const;

const materials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/materials' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(materialTypes),
    grade: z.number().int().min(1).max(11),
    subjects: z.array(z.string()).min(1),
    year: z.string().optional(),
    coauthor: z.string().optional(),
    /** Путь к файлу в public/, например /files/method/urok.pdf */
    file: z.string().optional(),
    summary: z.string(),
    /** Ключевые приёмы — показываются списком в блоке «Коротко» */
    techniques: z.array(z.string()).default([]),
    /** Дата добавления на сайт — для сортировки «Новые материалы» */
    added: z.coerce.date(),
  }),
});

export const collections = { materials };

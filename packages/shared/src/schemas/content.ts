import { z } from 'zod';

export const OutlineItemSchema = z.object({
  h2: z.string(),
  bullets: z.array(z.string()),
});

export const ContentDraftSchema = z.object({
  title: z.string(),
  metaDescription: z.string(),
  h1: z.string(),
  outline: z.array(OutlineItemSchema),
  bodyHtml: z.string(),
  schemaJsonLd: z.record(z.any()),
});

export type OutlineItem = z.infer<typeof OutlineItemSchema>;
export type ContentDraft = z.infer<typeof ContentDraftSchema>;


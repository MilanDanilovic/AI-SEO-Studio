import { z } from 'zod';

export const AuditDataSchema = z.object({
  url: z.string(),
  title: z.string().optional(),
  h1: z.string().optional(),
  h2Tags: z.array(z.string()),
  wordCount: z.number(),
  internalLinks: z.number(),
  externalLinks: z.number(),
  entities: z.array(z.string()),
  hasJsonLd: z.boolean(),
  existingSchemas: z.array(z.string()),
});

export type AuditData = z.infer<typeof AuditDataSchema>;


import { z } from 'zod';

export const FixTypeSchema = z.enum([
  'title',
  'meta',
  'h1',
  'section',
  'schema',
  'internalLink',
]);

export const FixProposalSchema = z.object({
  type: FixTypeSchema,
  before: z.string().optional(),
  after: z.string(),
  rationale: z.string(),
});

export const FixProposalsSchema = z.object({
  fixes: z.array(FixProposalSchema),
});

export type FixType = z.infer<typeof FixTypeSchema>;
export type FixProposal = z.infer<typeof FixProposalSchema>;
export type FixProposals = z.infer<typeof FixProposalsSchema>;


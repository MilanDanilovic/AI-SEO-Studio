import { z } from 'zod';

export const ClusterSchema = z.object({
  id: z.string(),
  label: z.string(),
  items: z.array(z.string()),
  repTerms: z.array(z.string()),
});

export const ClustersResponseSchema = z.object({
  clusters: z.array(ClusterSchema),
});

export type Cluster = z.infer<typeof ClusterSchema>;
export type ClustersResponse = z.infer<typeof ClustersResponseSchema>;


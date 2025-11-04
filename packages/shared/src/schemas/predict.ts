import { z } from 'zod';

export const PredictSchema = z.object({
  ctrDelta: z.number(),
  confLow: z.number(),
  confHigh: z.number(),
});

export type Prediction = z.infer<typeof PredictSchema>;


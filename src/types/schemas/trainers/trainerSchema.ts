import { z } from 'zod/v4';

export const TrainerListQuerySchema = z.object({
  name:   z.string().optional(),
  status: z.string().optional(),
  limit:  z.string().default('9999'),
  offset: z.string().default('0'),
});

export type TrainerListQuery = z.infer<typeof TrainerListQuerySchema>;

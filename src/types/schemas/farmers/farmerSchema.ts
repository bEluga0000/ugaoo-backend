import { z } from 'zod';

export const GetFarmersQuerySchema = z.object({
  // Location filters — all text labels as sent by the frontend
  state:       z.string().optional(),
  district:    z.string().optional(),
  block:       z.string().optional(),
  mbt:         z.string().optional(), // mbtcode (e.g. "JH-RAN-RAN-001")
  panchayath:  z.string().optional(), // gramPanchayat ID
  village:     z.string().optional(), // villageMaster ID

  // Other filters
  gender:       z.string().optional(), // masterData ID
  farmerStatus: z.string().optional(), // masterData ID
  project:      z.string().optional(), // project UUID
  search:       z.string().optional(),
  isActive:     z.enum(['active', 'inactive']).optional(),

  // Pagination
  page:  z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(200).default(20),
});

export type GetFarmersQuery = z.infer<typeof GetFarmersQuerySchema>;

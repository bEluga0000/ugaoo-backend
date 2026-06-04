import { z } from 'zod';

// Shared query schema for all report modules
export const ReportQuerySchema = z.object({
  search: z.string().optional(),
  name: z.string().optional(),
  producerId: z.string().optional(),
  status: z.string().optional(),
  state: z.string().optional(),
  district: z.string().optional(),
  block: z.string().optional(),
  mbtCode: z.string().optional(),
  panchayat: z.string().optional(),
  village: z.string().optional(),
  year: z.string().optional(),
  month: z.string().optional(),
  startdate: z.string().optional(),
  enddate: z.string().optional(),
  project: z.string().optional(),
  gender: z.string().optional(),
  income: z.string().optional(),
  offset: z.coerce.number().int().min(0).default(0),
  limit: z.coerce.number().int().min(1).max(5000).default(100),
});

export type ReportQuery = z.infer<typeof ReportQuerySchema>;

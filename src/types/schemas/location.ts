import { z } from 'zod';

// ✅ Shared filter input
export const LocationFilterSchema = z.object({
  state: z.string().optional(),
  district: z.string().optional(),
  block: z.string().optional(),
  mbt: z.string().optional(),
  name: z.string().optional(),
  status: z.enum(['active', 'inactive']).optional(),
  active: z.enum(['true', 'false']).optional(),
  limit: z.string().default('10').transform(Number),
  offset: z.string().default('0').transform(Number),
});

export type LocationFilterInput = z.infer<typeof LocationFilterSchema>;

// ✅ Dropdown option
export const DropdownOptionSchema = z.object({
  value: z.string(),
  label: z.string(),
});

export type DropdownOption = z.infer<typeof DropdownOptionSchema>;

// ✅ Full output fields
export const FullOutputFieldSchema = z.object({
  id: z.string(),
  nameShow: z.string().nullable(),
  name: z.string().nullable(),
  dataGroup: z.string().nullable(),
  dataGroupId: z.string().nullable(),
  code: z.string().nullable(),
  parentDataShow: z.string().nullable().optional(),
  parentData: z.string().nullable().optional(),
  parentDataCode: z.string().nullable().optional(),
  isActive: z.boolean(),
  descriptionCode: z.string().nullable(),
  stateShow: z.string().nullable().optional(),
  state: z.string().nullable().optional(),
  stateId: z.string().nullable().optional(),
  stateCode: z.string().nullable().optional(),
});

export type FullOutputField = z.infer<typeof FullOutputFieldSchema>;


// ✅ Delete response
export const DeleteLocationResponseSchema = z.object({
  msg: z.string(),
});

export type DeleteLocationResponse = z.infer<typeof DeleteLocationResponseSchema>;
// src/schemas/common
import { z } from 'zod';

// ✅ Common response schemas
export const MessageResponseSchema = z.object({
  message: z.string(),
});

export type MessageResponse = z.infer<typeof MessageResponseSchema>;

export const SuccessResponseSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
});

export type SuccessResponse = z.infer<typeof SuccessResponseSchema>;

export const DataResponseSchema = z.object({
  data: z.any(),
});

export type DataResponse = z.infer<typeof DataResponseSchema>;

export const DeleteRequestSchema = z.object({
  id: z.string(),
});

export type DeleteRequest = z.infer<typeof DeleteRequestSchema>;

// ✅ Common ID request
export const IdRequestSchema = z.object({
  id: z.string(),
});

export type IdRequest = z.infer<typeof IdRequestSchema>;

// ✅ Common option schema for all dropdowns/selects
export const CommonOptionSchema = z.object({
  label: z.string().min(1, 'Label is required'),
  value: z.string().min(1, 'Value is required'),
});

export type CommonOption = z.infer<typeof CommonOptionSchema>;

// ✅ Array of common options
export const CommonOptionsSchema = z.array(CommonOptionSchema);

export type CommonOptions = z.infer<typeof CommonOptionsSchema>;

// ✅ Response schema with options
export const OptionsResponseSchema = z.object({
  options: CommonOptionsSchema,
});

export type OptionsResponse = z.infer<typeof OptionsResponseSchema>;


// ✅ COMMON PAGINATION SCHEMA - REUSE EVERYWHERE
export const PaginationSchema = z.object({
  limit: z.string().default('10').transform(Number).pipe(z.number().min(1).max(100)).optional(),
  offset: z.string().default('0').transform(Number).pipe(z.number().min(0)).optional(),
})

export type Pagination = z.infer<typeof PaginationSchema>
// Common Name schema - reuse everywhere
export const NameSchema = z.string().optional()
export type Name = z.infer<typeof NameSchema>

// ✅ COMMON STATUS SCHEMA - REUSE EVERYWHERE
export const StatusSchema = z.enum(['active', 'inactive']).optional()

export type Status = z.infer<typeof StatusSchema>

// ✅ COMMON FILTER BASE - EXTEND THIS
export const FilterBaseSchema = PaginationSchema.extend({
  status: StatusSchema,
  name:NameSchema
})

export type FilterBase = z.infer<typeof FilterBaseSchema>

// ✅ LOCATION FILTER BASE - REUSABLE EVERYWHERE
export const FilterLocationBaseSchema = FilterBaseSchema.extend({
  state: z.string().optional(),
  district: z.string().optional(),
  block: z.string().optional(),
  mbt: z.string().optional(),
  panchayat:z.string().optional(),
  village:z.string().optional(),
})

export type FilterLocationBase = z.infer<typeof FilterLocationBaseSchema>

// ✅ VALUE TYPE - Define the allowed values
const valueTypeSchema = z.enum(['id', 'code'])
export type ValueType = z.infer<typeof valueTypeSchema>

// ✅ COMMON OPTION REQUEST SCHEMA
export const commonOptionRequestSchema = z.object({
  value: valueTypeSchema.default('id'), 
})


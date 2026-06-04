import { z } from 'zod';
import { commonOptionRequestSchema, DeleteRequestSchema, FilterBaseSchema, IdRequestSchema } from '../../common';


// ✅ Common schema for master data
export const MasterDataBaseSchema = z.object({
  id: z.string().min(1, 'ID is required'),
  name: z.string().nullable(),
  code: z.string().nullable(),
  sourceId: z.string().optional().nullable(),
  descriptionCode: z.string().optional().nullable(),
  isActive: z.boolean(),
  createdOn: z.coerce.string(),
});


// ✅ Create master data schema
export const CreateMasterDataSchema = z.object({
  name: z.string().min(1, 'Name is required').trim(),
  refClassCode: z.string(),
  sourceId: z.string().optional().nullable(),
  descriptionCode: z.string().optional().nullable(),
  parentDataCode: z.string().optional().nullable(),
});

export type CreateMasterDataInput = z.infer<typeof CreateMasterDataSchema>;

// ✅ Update master data schema
export const EditMasterDataSchema = CreateMasterDataSchema.extend({
  id: z.string()
})

export type EditMasterDataInput = z.infer<typeof EditMasterDataSchema>;

// ✅ Query schema for list
export const MasterDataQuerySchema = FilterBaseSchema.extend({
  dataGroup: z.string().optional(),
})

export type MasterDataQuery = z.infer<typeof MasterDataQuerySchema>;

// ✅ Delete schema
export const DeleteMasterDataSchema = DeleteRequestSchema;

export type DeleteMasterDataInput = z.infer<typeof DeleteMasterDataSchema>;

// ✅ Response schema
export const MasterDataResponseSchema = z.object({
  id: z.string().min(1, 'ID is required'),
  dataGroup: z.string(),  // ✅ Add this
  label: z.string().nullable(),
  code: z.string().nullable(),
  parentData: z.string().nullable().optional(),  // ✅ Add this
  isActive: z.boolean(),
  descriptionCode: z.string().nullable().optional(),
});

export type MasterDataResponse = z.infer<typeof MasterDataResponseSchema>;


// ✅ Response schema
export const MasterDataOneResponseSchema = z.object({
  id: z.string().min(1, 'ID is required'),
  dataGroupId: z.string(),
  dataGroup: z.string(),
  label: z.string().nullable(),
  code: z.string().nullable(),
  parentDataId: z.string().nullable().optional(),
  parentData: z.string().nullable().optional(),
  isActive: z.boolean(),
  descriptionCode: z.string().nullable().optional(),
});

export type MasterDataOneResponse = z.infer<typeof MasterDataOneResponseSchema>;

// ✅ List response schema
export const MasterDataListResponseSchema = z.object({
  data: z.array(MasterDataResponseSchema),
});

export type MasterDataListResponse = z.infer<typeof MasterDataListResponseSchema>;

// ✅ Count response schema
export const MasterDataCountResponseSchema = z.object({
  count: z.number(),
});

export type MasterDataCountResponse = z.infer<typeof MasterDataCountResponseSchema>;

export const MasterDataOptionRequestSchema = commonOptionRequestSchema.extend({
  dataGroup: z.string().optional()
})
export type MasterDataOptionRequest = z.infer<typeof MasterDataOptionRequestSchema>;


// ✅ Option translation schemas
export const GetOptionTranslationsSchema = IdRequestSchema

export type GetOptionTranslationsInput = z.infer<typeof GetOptionTranslationsSchema>;

export const AddOptionTranslationSchema = z.array(
  z.object({
    masterDataId: z.string().optional(),
    languageCode: z.string().uuid('Invalid language code ID'),
    description: z.string().min(1, 'Description is required'),
  })
);

export type AddOptionTranslationInput = z.infer<typeof AddOptionTranslationSchema>;
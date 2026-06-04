import { z } from 'zod';
import { CommonOptionsSchema, DeleteRequestSchema, FilterBaseSchema, MessageResponseSchema } from '../../common';


// ✅ Create data group - name required, parent optional
export const CreateDataGroupSchema = z.object({
  name: z.string().min(1, 'Name is required').trim(),
  parent: z.string().optional(),
});


export type CreateDataGroup = z.infer<typeof CreateDataGroupSchema>;

// ✅ Edit data group - id required, name and parent optional
export const EditDataGroupSchema = CreateDataGroupSchema.extend ({
  id: z.string(),
});

export type EditDataGroup = z.infer<typeof EditDataGroupSchema>;

// ✅ Delete data group - reuse common DeleteRequest
export const DeleteDataGroupSchema = DeleteRequestSchema;

export type DeleteDataGroup = z.infer<typeof DeleteDataGroupSchema>;

export const DataGroupsQuerySchema = FilterBaseSchema
export type DataGroupsQuery = z.infer<typeof DataGroupsQuerySchema>;

// ✅ Response schemas
export const DataGroupResponseSchema = z.object({
  id: z.string(),
  dataGroup: z.string(),
  code: z.string(),
  parent: z.string().nullable().optional(),
  createdBy: z.string(),
  isActive: z.boolean(),
});

export const DataGroupOneResponseSchema = z.object({
  id: z.string(),
  dataGroup: z.string(),
  code: z.string(),
  parent: z.string().nullable().optional(),
  parentId:z.string().nullable().optional(),
});
export type DataGroupOneResponse = z.infer<typeof DataGroupOneResponseSchema>;

export type DataGroupResponse = z.infer<typeof DataGroupResponseSchema>;

export const DataGroupOptionSchema = CommonOptionsSchema

export type DataGroupOption = z.infer<typeof DataGroupOptionSchema>;

export const CreateDataGroupResponseSchema = MessageResponseSchema

export type CreateDataGroupResponse = z.infer<typeof CreateDataGroupResponseSchema>;
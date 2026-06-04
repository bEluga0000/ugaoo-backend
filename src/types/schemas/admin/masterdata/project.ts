import { z } from 'zod';
import { DeleteRequestSchema, IdRequestSchema } from '../../common';

// ✅ Base schema
export const ProjectBaseSchema = z.object({
  id: z.string(),
  projectname: z.string(),
  projecttype: z.string().nullable(),
  fromdatetime: z.string().or(z.date()).nullable(),
  todatetime: z.string().or(z.date()).nullable(),
  tenant: z.string().nullable(),
  createdtenant: z.string().nullable(),
  createduser: z.string().nullable(),
  isActive: z.boolean(),
});

// ✅ Create project schema
export const CreateProjectSchema = z.object({
  projectname: z.string().min(1, 'Project name is required').trim(),
  projecttype: z.string().optional().nullable(),
  fromdatetime: z.string().or(z.date()).optional().nullable(),
  todatetime: z.string().or(z.date()).optional().nullable(),
});
export type CreateProjectInput = z.infer<typeof CreateProjectSchema>;

// ✅ Update project schema
export const UpdateProjectSchema = CreateProjectSchema.extend({
  id: z.string(),
});
export type UpdateProjectInput = z.infer<typeof UpdateProjectSchema>;

// ✅ Find many query schema
export const ProjectQuerySchema = z.object({
  name: z.string().optional(),
  status: z.enum(['active', 'inactive']).optional(),
  tenant: z.string().optional(),
  limit: z.string().default('10').transform(Number),
  offset: z.string().default('0').transform(Number),
})
export type ProjectQuery = z.infer<typeof ProjectQuerySchema>;

// ✅ find many Response schema
export const ProjectResponseSchema = z.object({
  id: z.string(),
  projectname: z.string(),
  projecttype: z.string().nullable(),
  // fromdatetime: z.string().or(z.date()).nullable(),
  // todatetime: z.string().or(z.date()).nullable(),
  createduser: z.string().nullable(),
  isActive: z.boolean(),
});
export type ProjectResponse = z.infer<typeof ProjectResponseSchema>;

// find one query schema
export const ProjectOneQuerySchema = IdRequestSchema
export type ProjectOneQuery = z.infer<typeof ProjectOneQuerySchema>;

// find one response schema
export const ProjectOneResponseSchema = z.object({
  id: z.string(),
  projectname: z.string(),
  fromdatetime: z.string().or(z.date()).nullable(),
  todatetime: z.string().or(z.date()).nullable(),
});
export type ProjectOneResponse = z.infer<typeof ProjectOneResponseSchema>;

// ✅ List response
export const ProjectListResponseSchema = z.object({
  data: z.array(ProjectResponseSchema),
});

export type ProjectListResponse = z.infer<typeof ProjectListResponseSchema>;

// ✅ Count response
export const ProjectCountResponseSchema = z.object({
  count: z.number(),
});

export type ProjectCountResponse = z.infer<typeof ProjectCountResponseSchema>;

// ✅ Create response
export const CreateProjectResponseSchema = z.object({
  id: z.string(),
  projectname: z.string(),
  message: z.string(),
});

export type CreateProjectResponse = z.infer<typeof CreateProjectResponseSchema>;

// ✅ Parent group response
export const ParentGroupSchema = z.object({
  value: z.string(),
  label: z.string(),
});

export type ParentGroup = z.infer<typeof ParentGroupSchema>;


// ✅ Project translation
export const ProjectTranslationSchema = z.object({
  id: z.string(),
  language: z.string(),
  languageLabel: z.string().nullable(),
  description: z.string().nullable(),
});

export type ProjectTranslation = z.infer<typeof ProjectTranslationSchema>;

export const AddProjectTranslationSchema = z.object({
  projectId: z.string(),
  translations: z.array(
    z.object({
      languageCode: z.string().min(1, 'Language code is required'),
      description: z.string().optional().nullable(),
    })
  ),
});

export type AddProjectTranslationInput = z.infer<typeof AddProjectTranslationSchema>;

export const DeleteProjectTranslationSchema = DeleteRequestSchema

export type DeleteProjectTranslationInput = z.infer<typeof DeleteProjectTranslationSchema>;

export const GetProjectTranslationSchema = IdRequestSchema

export type GetProjectTranslationInput = z.infer<typeof GetProjectTranslationSchema>;



/**
 * Schema for assigning user to project
 */
export const AssignProjectSchema = z.object({
  userId: z
    .string()
    .uuid('Invalid user ID'),

  projectId: z
    .string()
    .min(1, 'Project is required'),

})

/**
 * Schema for project participant response
 */
export const ProjectParticipantResponseSchema = z.object({
  user: z.string(),
  project: z.string(),
  isactive: z.boolean(),
})

export type AssignProjectInput = z.infer<typeof AssignProjectSchema>
export type ProjectParticipantResponse = z.infer<typeof ProjectParticipantResponseSchema>

// ── HELPER EXPORT ────────────────────────────────────────────────

export const projectParticipantValidation = {
  schemas: {
    assign: AssignProjectSchema,
    response: ProjectParticipantResponseSchema,
  },
}
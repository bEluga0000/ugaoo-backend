import { z } from 'zod';

// ── Survey list / filter ──────────────────────────────────────────────────────

export const SurveyListQuerySchema = z.object({
  name:     z.string().optional(),
  userType: z.string().optional(),
  language: z.string().optional(),
  project:  z.string().optional(),
  location: z.string().optional(),
  offset:   z.coerce.number().default(0),
  limit:    z.coerce.number().default(8),
});

export const SurveyCountQuerySchema = z.object({
  name:     z.string().optional(),
  userType: z.string().optional(),
  language: z.string().optional(),
  project:  z.string().optional(),
  location: z.string().optional(),
});

export const UsersListForSurveyQuerySchema = z.object({
  userType:   z.string().optional(),
  department: z.string().optional(),
  project:    z.string().optional(),
  location:   z.string().optional(),
});

// ── Survey CRUD ───────────────────────────────────────────────────────────────

export const CreateSurveySchema = z.object({
  name:        z.string().min(1),
  description: z.string().optional(),
  category:    z.string().optional(),
  startDate:   z.string(),
  endDate:     z.string(),
  order:       z.number().optional(),
  project:     z.string().optional(),
  location:    z.string().optional(),
  userType:    z.string().optional(),
  languages:   z.array(z.string()).optional(),
  states:      z.array(z.string()).optional(),
  departments: z.array(z.string()).optional(),
});

export const UpdateSurveySchema = z.object({
  name:              z.string().optional(),
  description:       z.string().optional(),
  category:          z.string().optional(),
  startDate:         z.string().optional(),
  endDate:           z.string().optional(),
  order:             z.number().optional(),
  userType:          z.string().optional(),
  languages:         z.array(z.string()).optional(),
  surveyData:        z.array(z.object({ id: z.string(), title: z.string(), refdatacode: z.string() })).optional(),
  newStates:         z.array(z.string()).optional(),
  removedStates:     z.array(z.string()).optional(),
  newDepartments:    z.array(z.string()).optional(),
  removedDepartments:z.array(z.string()).optional(),
});

// ── Survey Sections ───────────────────────────────────────────────────────────

export const CreateSurveySectionSchema = z.object({
  surveyId: z.string().uuid(),
  name:     z.string().min(1),
  order:    z.number(),
  language: z.string(),
});

export const UpdateSurveySectionSchema = z.object({
  sectionId:      z.string().uuid(),
  name:           z.string(),
  order:          z.number().optional(),
  sectionDetailId:z.string().optional(),
  language:       z.string(),
});

// ── Survey Questions ──────────────────────────────────────────────────────────

export const CreateSurveyQuestionSchema = z.object({
  sectionId:  z.string().uuid(),
  text:       z.string().min(1),
  type:       z.string(),
  order:      z.number().optional(),
  previousId: z.string().optional(),
  optionId:   z.string().optional(),
  optionof:   z.string().optional(),
  language:   z.string(),
  isRequired: z.boolean().optional(),
  options:    z.array(z.object({ text: z.string() })).optional(),
});

export const UpdateSurveyQuestionSchema = z.object({
  questionId:      z.string().uuid(),
  sectionId:       z.string().optional(),
  text:            z.string().optional(),
  order:           z.number().optional(),
  optionof:        z.string().optional(),
  charlimit:       z.number().optional(),
  createdchannel:  z.string().optional(),
  questionDetailsId:z.string().optional(),
  language:        z.string(),
  isRequired:      z.boolean().optional(),
  options: z.array(z.object({
    id:             z.string(),
    text:           z.string(),
    order:          z.number().optional(),
    createdchannel: z.string().optional(),
    optionDetailsId:z.string().optional(),
  })).optional(),
});

// ── Survey Options ────────────────────────────────────────────────────────────

export const UpdateSurveyOptionSchema = z.object({
  id:            z.string(),
  optionImageUrl:z.string().optional(),
  createdchannel:z.string().optional(),
  text:          z.string().optional(),
  order:         z.number().optional(),
  questionId:    z.string().optional(),
  optionDetailsId:z.string().optional(),
});

export const ConditionalQuestionSchema = z.object({
  id:         z.string(),
  questionId: z.string(),
});

// ── Survey Responses ──────────────────────────────────────────────────────────

export const CreateSurveyResponseSchema = z.object({
  surveyId:  z.string().uuid(),
  responses: z.array(z.object({
    questionId:      z.string(),
    questionType:    z.string().optional(),
    response:        z.string(),
    createdDateTime: z.string().optional(),
  })),
});

export const ResponseListQuerySchema = z.object({
  page:  z.coerce.number().optional(),
  limit: z.coerce.number().optional(),
});

// ── Types ─────────────────────────────────────────────────────────────────────

export type SurveyListQuery         = z.infer<typeof SurveyListQuerySchema>;
export type SurveyCountQuery        = z.infer<typeof SurveyCountQuerySchema>;
export type CreateSurveyInput       = z.infer<typeof CreateSurveySchema>;
export type UpdateSurveyInput       = z.infer<typeof UpdateSurveySchema>;
export type CreateSurveySectionInput= z.infer<typeof CreateSurveySectionSchema>;
export type UpdateSurveySectionInput= z.infer<typeof UpdateSurveySectionSchema>;
export type CreateSurveyQuestionInput=z.infer<typeof CreateSurveyQuestionSchema>;
export type UpdateSurveyQuestionInput=z.infer<typeof UpdateSurveyQuestionSchema>;
export type UpdateSurveyOptionInput = z.infer<typeof UpdateSurveyOptionSchema>;
export type CreateSurveyResponseInput=z.infer<typeof CreateSurveyResponseSchema>;

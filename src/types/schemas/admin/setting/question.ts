import { z } from 'zod';
import { DeleteRequestSchema } from '../../common';



export const GetQuestionTranslationResponseSchema = z.object({
  id: z.string().min(1, 'Question code is required'),
  questionId: z.string(),
  question: z.string(),
  translatedQuestion: z.string(),
  languageMasterDataCode: z.string(),
  languageLabel: z.string(),
});
export type GetQuestionTranslationResponse = z.infer<typeof GetQuestionTranslationResponseSchema>;


export const GetQuestionResponseSchema = z.object({
  id: z.string().min(1, 'Question code is required'),
  question: z.string().min(1, 'Question code is required'),
  questionSection: z.string().min(1, 'Question code is required'),
  questionOrder: z.number(),
  isActive: z.boolean(),
  questionGroup: z.string()
});
export type GetQuestionResponse = z.infer<typeof GetQuestionResponseSchema>;
// ✅ Question schemas
export const GetQuestionQuerySchema = z.object({
  section: z.string().optional(),
  questionId: z.string().optional(),
}).passthrough();

export type GetQuestionQuery = z.infer<typeof GetQuestionQuerySchema>;

export const CreateQuestionSchema = z.object({
  questionCode: z.string().min(1, 'Question code is required'),
  questionOrder: z.number().int('Question order must be an integer'),
  section: z.string().min(1, 'Section is required'),
  sectionOrder: z.number().int('Section order must be an integer'),
  question: z.string().min(1, 'Question text is required'),
});

export type CreateQuestionInput = z.infer<typeof CreateQuestionSchema>;

// ✅ Translation schemas
export const AddTranslationSchema = z.array(
  z.object({
    questionId: z.string(),
    languageCode: z.string(),
    translatedQuestion: z.string().min(1, 'Translated question is required'),
  })
);

export type AddTranslationInput = z.infer<typeof AddTranslationSchema>;

// ✅ Config/Visibility schemas
export const AddConfigSchema = z.array(
  z.object({
    questionId: z.string().optional(),
    location: z.string(),
    visibility: z.boolean(),
    required: z.boolean().optional(),
  })
);

export type AddConfigInput = z.infer<typeof AddConfigSchema>;

// ✅ Delete schemas
export const DeleteItemSchema = DeleteRequestSchema

export type DeleteItemInput = z.infer<typeof DeleteItemSchema>;


export const GetQuestionConfigResponseSchema = z.object({
  id: z.string(),
  questionId: z.string(),
  question: z.string(),
  stateCode: z.string(),
  stateLabel: z.string(),
  required: z.boolean(),
  visibility: z.boolean(),
});
export type GetQuestionConfigResponse = z.infer<typeof GetQuestionConfigResponseSchema>;
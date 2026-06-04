import z from "zod";
import { FilterLocationBaseSchema } from "../../common";

// ✅ Block many response
export const BlockResponseSchema = z.object({
    id: z.string(),
    name: z.string(),
    code: z.string(),
    isActive: z.boolean(),
    stateShow: z.string(),
    districtShow: z.string()
});

export type BlockResponse = z.infer<typeof BlockResponseSchema>;

// ✅ Shared filter input
export const BlockQuerySchema = FilterLocationBaseSchema

export type BlockQuery = z.infer<typeof BlockQuerySchema>;

// ✅ Block one response
export const BlockOneResponseSchema = z.object({
    id: z.string(),
    name: z.string(),
    code: z.string(),
    descriptionCode: z.string(),
    district: z.string(),
    districtId: z.string(),
    state: z.string(),
    stateId: z.string(),
});

export type BlockOneResponse = z.infer<typeof BlockOneResponseSchema>;


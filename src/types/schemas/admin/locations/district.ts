import z from "zod";
import { FilterLocationBaseSchema } from "../../common";

// ✅ District many response
export const DistrictResponseSchema = z.object({
    id: z.string(),
    name: z.string(),
    code: z.string(),
    isActive: z.boolean(),
    stateShow: z.string(),
});

export type DistrictResponse = z.infer<typeof DistrictResponseSchema>;

// ✅ Shared filter input
export const DistrictQuerySchema = FilterLocationBaseSchema

export type DistrictQuery = z.infer<typeof DistrictQuerySchema>;

// ✅ District one response
export const DistrictOneResponseSchema = z.object({
    id: z.string(),
    name: z.string(),
    code: z.string(),
    descriptionCode: z.string(),
    state: z.string(),
    stateId: z.string(),
});

export type DistrictOneResponse = z.infer<typeof DistrictOneResponseSchema>;


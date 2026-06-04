import z from "zod";
import { FilterBaseSchema } from "../../common";

// ✅ Location response
export const StateResponseSchema = z.object({
    id: z.string(),
    name: z.string(),
    code: z.string(),
    isActive: z.boolean(),
});

export type StateResponse = z.infer<typeof StateResponseSchema>;

// ✅ Shared filter input
export const StateQuerySchema = FilterBaseSchema

export type StateQuery = z.infer<typeof StateQuerySchema>;


// ✅ State one response
export const StateOneResponseSchema = z.object({
    id: z.string(),
    name: z.string(),
    code: z.string(),
    descriptionCode:z.string()
});

export type StateOneResponse = z.infer<typeof StateOneResponseSchema>;


// src/api/schemas/admin/locations/locationOption.ts

import { z } from 'zod'
import { CommonOptionsSchema } from '../../common'

// ── LocationOptionsResponse Schema ───────────────────────────

export const locationOptionsResponseSchema = z.object({
    states:CommonOptionsSchema,
    districts: CommonOptionsSchema,
    blocks: CommonOptionsSchema,
    mbts: CommonOptionsSchema,
    panchayats: CommonOptionsSchema,
    villages: CommonOptionsSchema
})

export type LocationOptionsResponse = z.infer<typeof locationOptionsResponseSchema>
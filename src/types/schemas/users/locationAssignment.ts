import { z } from 'zod'

export const LocationAssignmentQuerySchema = z.object({
  staffId: z.string().min(1, 'staffId is required'),
})
export type LocationAssignmentQuery = z.infer<typeof LocationAssignmentQuerySchema>

export const SaveLocationAssignmentSchema = z.object({
  staffId: z.string().min(1, 'staffId is required'),
  locations: z.array(
    z.object({
      parent: z.string().min(1),
      child: z.array(z.string().min(1)),
    }),
  ).min(1, 'At least one location required'),
})
export type SaveLocationAssignment = z.infer<typeof SaveLocationAssignmentSchema>

// ── Response types (mirror frontend types) ─────────────────────
export interface ChildLocation {
  child: string
  childCode: string
}

export interface GroupedLocation {
  parent: string
  parentCode: string
  children: ChildLocation[]
}

export interface LocationAssignmentRefData {
  designation: string
  refData: GroupedLocation[]
}

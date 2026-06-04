// src/routes/admin/locations/locationOptions.ts

import { Router, Request, Response, NextFunction } from 'express'
import { authMiddleware } from '../../../middleware/auth'
import { Database } from '../../../config/database'
import { sendSuccess } from '../../../utils/response'
import { FilterLocationBase, FilterLocationBaseSchema } from '@/types/schemas/common'
import { getLocationOptions } from '@/models/admin/locations/locationOptionModal'

export function createLocationOptionsRoutes() {
    const router = Router()

    // ── Route ─────────────────────────────────────────────────

    /**
     * GET /location-options
     *
     * Get location options based on parent selections
     * Returns hierarchical location data based on provided parent codes
     *
     * Query Parameters (all optional):
     * - stateCode: Get districts for this state code
     * - districtCode: Get blocks for this district code
     * - blockCode: Get MBTs for this block code
     * - mbtCode: Get panchayats for this MBT code
     * - panchayatId: Get villages for this panchayat ID
     *
     * Response:
     * {
     *   "data": {
     *     "districts": [{ "label": "Chikballapur", "value": "DC1" }],
     *     "blocks": [],
     *     "mbts": [],
     *     "panchayats": [],
     *     "villages": []
     *   }
     * }
     *
     * Note: Returns empty arrays for options without parent selections
     * This reduces data transfer and improves performance
     */
    router.get(
        '/',
        authMiddleware,
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database

                // ✅ Parse and validate query parameters
                const input = FilterLocationBaseSchema.parse(
                    req.query
                ) as FilterLocationBase

                // ✅ Get location options based on parent selections
                const locationOptions = await getLocationOptions(db, input)

                // ✅ Return response
                sendSuccess(res, locationOptions, 200)
            } catch (error) {
                next(error)
            }
        }
    )

    return router
}
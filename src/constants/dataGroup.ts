// ✅ DATA GROUP CODES - REUSABLE CONSTANTS
export const DATA_GROUP_CODES = {
  STATE: {code:'REGION_STATE',id:'5992'},
  DISTRICT: {code:'REGION_DISTRICT',id:'5993'},
  BLOCK: {code:'REGION_BLOCK',id:'5994'},
} as const

export type DataGroupCode = typeof DATA_GROUP_CODES[keyof typeof DATA_GROUP_CODES]

// ✅ HELPER: Get all data group codes as array
export const getAllDataGroupCodes = (): DataGroupCode[] =>
  Object.values(DATA_GROUP_CODES);

// ✅ HELPER: Get code strings only (for filtering by code)
export const getDataGroupCodeStrings = () =>
  Object.values(DATA_GROUP_CODES).map(dg => dg.code) as [string, ...string[]]

// ✅ HELPER: Get ID strings only (for filtering by id)
export const getDataGroupIdStrings = () =>
  Object.values(DATA_GROUP_CODES).map(dg => dg.id) as [string, ...string[]]
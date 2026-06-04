# Locations Module

## Hierarchy

```
State → District → Block → MBT → Panchayat → Village
```

States, Districts, and Blocks are stored in the `masterData` table (with specific data group codes).  
MBT, Panchayat, and Village have their own dedicated tables.

## Route Files

| Route prefix | File |
|---|---|
| `/state` | `src/routes/admin/locations/state.ts` |
| `/district` | `src/routes/admin/locations/district.ts` |
| `/block` | `src/routes/admin/locations/block.ts` |
| `/mbt` | `src/routes/mbt.ts` |
| `/panchayats` | `src/routes/admin/locations/panchayat.ts` |
| `/village` | `src/routes/admin/locations/village.ts` |
| `/location-options` | `src/routes/admin/locations/locationOption.ts` |

## State/District/Block (masterData-backed)

These are read from the `masterData` table filtered by `dataGroup` codes:
- `DATA_GROUP_CODES.REGION_STATE`
- `DATA_GROUP_CODES.REGION_DISTRICT`
- `DATA_GROUP_CODES.REGION_BLOCK`

Models return `(id, name, code, isActive)` for list views, plus parent chain for detail views. Aliases are used to join master data multiple times for hierarchy:

```ts
const stateAlias = aliasedTable(masterDataInIndustreeDb, 'stateAlias')
const districtAlias = aliasedTable(masterDataInIndustreeDb, 'districtAlias')
```

**State model** (`src/models/admin/locations/stateModel.ts`): `findFullStates()`, `countFullStates()`, `findOneState()`, `StatesOptions()` (for dropdowns).

**District model** (`src/models/admin/locations/districtModal.ts`): `findFullDistricts()` joins state parent. `DistrictOptions()` returns `{ value, label }` pairs.

**Block model** (`src/models/admin/locations/blockModal.ts`): `findFullBlocks()` joins district + state chain. `BlockOptions()`.

## MBT (`src/models/admin/locations/mbtModel.ts`)

MBT (Market-Based Training) has its own table. Operations:

- `findManyMBT(db, query)` — filters by state/district/block UUID, name (ilike), status
- `countMBT(db, query)` — same filters
- `findOneMBT(db, id)` — with full location chain
- `createMBT(db, input, userInfo)` — validates state, district, block IDs exist in masterData in **parallel** via `validateMasterDataBatch()`, then inserts
- `updateMBT(db, input, userInfo)` — partial update
- `deleteMBT(db, id)` — soft delete (`isActive = false`)
- `findLocationExist(db, { state, district, block, mbt })` — returns `locationCodes.id` for valid hierarchy (used by user creation)

## Panchayat (`src/models/admin/locations/panchayatModel.ts`)

- `findManyPanchayats(db, query)` — filters by mbt, block, name
- `findOnePanchayat(db, id)` — full hierarchy
- `createPanchayat(db, input, userInfo)` / `updatePanchayat` / `deletePanchayat` (soft)
- `findPanchayatExists(db, panchayatId, blockId?, mbtId?)` — used by user creation validation

## Village (`src/models/admin/locations/villageModal.ts`)

- `findManyVillages(db, query)` — linked to gram panchayat and location codes
- `findOneVillages(db, id)`
- `createVillage` / `updateVillage` / `deleteVillage` (soft)
- `findVillageExists(db, villageId, panchayatId)` — used by user creation validation

## Location Options (`src/models/admin/locations/locationOptionModal.ts`)

`getLocationOptions(db, filters)` returns all dropdowns in **one parallel call**:

```ts
{
  states: [{ value, label }]
  districts: [{ value, label }]  // filtered by state
  blocks: [{ value, label }]     // filtered by district
  mbts: [{ value, label }]       // filtered by block
  panchayats: [{ value, label }] // filtered by mbt
  villages: [{ value, label }]   // filtered by panchayat
}
```

Individual fetchers: `getStates()`, `getDistrictsByState()`, `getBlocksByDistrict()`, `getMBTsByBlock()`, `getPanchayatsByMBT()`, `getVillagesByPanchayat()`.

## Validation Pattern

Location hierarchy validation in user creation uses `findLocationExist()` which queries the `locationCodes` table — a pre-built cross-reference table of valid state+district+block+MBT combinations. This is the source of truth for valid location hierarchies.

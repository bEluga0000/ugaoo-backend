# Master Data Module

Master data is the central reference/lookup system for the entire application. Almost every domain (designations, departments, contact types, states, districts, blocks, languages, etc.) is backed by master data records.

## Data Model

Two core tables:
- `masterData` — the actual records (`id`, `refDataCode`, `description`, `dataGroup`, `parent`, `sourceId`, `refClassCode`, `isActive`)
- `dataGroup` — categories that master data belongs to (`id`, `code`, `name`, `parent`)

## Data Groups (`src/models/admin/masterdata/dataGroupModel.ts`)

Route: `/data-group`

- `findDataGroups(db, query)` — list with optional parent join, name filter, status filter
- `countDataGroups(db, query)`
- `findDataOneGroup(db, id)` — single group with parent info
- `createDataGroup(db, input, userInfo)` — auto-generates code from name using `generateCode()`, validates parent if provided, creates in transaction
- `updateDataGroup(db, input, userInfo)` — validates new parent if changing hierarchy
- `deleteDataGroup(db, id)` — soft delete
- `getDataGroupOptions(db)` — `{ value, label }` pairs for dropdowns

Code generation: `generateCode('crop type', 'wheat')` → `'CROP_TYPE.WHEAT'`

## Master Data Records (`src/models/admin/masterdata/masterDataModel.ts`)

Route: `/master-data`

- `createMasterData(db, input, userInfo)` — validates: data group exists, refClassCode unique within group, sourceId valid, descriptionCode valid, parent belongs to same group. All checks run in parallel.
- `getMasterData(db, query)` — filtered list with parent data via self-join aliasing
- `updateMasterData(db, input, userInfo)`
- `deleteMasterData(db, id)` — soft delete
- Translation management: add/get/delete translations per language code
- Config management: add/get/delete display configs (location, visibility, required flags)

## Validation Utility (`src/utils/masterDataValidation.ts`)

`validateMasterData(db, { id?, code?, name?, dataGroupCode })` — searches for a master data record by any of: id, refDataCode, or description. Used extensively across models to validate foreign references.

`validateMasterDataBatch(db, validations[])` — runs multiple `validateMasterData` calls in `Promise.all`. Used by MBT creation to validate state/district/block simultaneously.

## Constants (`src/constants/masterData.ts`)

All master data codes that the code references directly are here. **Always use these — never hardcode strings or UUIDs inline.**

Key groups:
- `DESIGNATION_CODES` — Admin, coordinators (State/District/Block/MBT), Cluster Supervisor, CRP
- `DEPARTMENT_CODES` — Bamboo Field Team, Bamboo Operations
- `CONTACT_TYPE_CODES` — MOBILE, EMAIL
- `USER_TYPE_CODES` — USER, ADMIN
- `ADDRESS_TYPE_CODES` — CORRESPONDENCE, OFFICE
- `COUNTRY_CODES` — INDIA

Helper functions available: `findDesignationById()`, `isValidDesignationCode()`, `getDepartmentIdsByKeys()`, etc.

## Data Group Constants (`src/constants/dataGroup.ts`)

`DATA_GROUP_CODES` — REGION_STATE, REGION_DISTRICT, REGION_BLOCK, with helpers to get arrays of codes/IDs for Zod enum schemas.

## Projects (`src/models/admin/masterdata/projectModel.ts`)

Route: `/project`

- `createProject(db, input, userInfo)` — checks duplicate name within tenant, inserts
- `updateProject(db, input, userInfo)` — checks duplicate excluding self
- `findManyProjects` / `countProjects` / `findOneProject`
- `getParentGroups(db)` — all active projects as dropdown options
- Translation management: `getProjectTranslations`, `addProjectTranslations`, `deleteProjectTranslation`
- Participant: `projectAssign(db, input, userInfo)` — assign user to project (409 if already assigned)
- `findByUserId`, `isAssigned`, `remove` — project-user relationship helpers

## Code Generation (`src/utils/generateCode.ts`)

```ts
generateCode(groupName: string, itemName: string): string
// e.g. generateCode('data group', 'bamboo team') → 'DATA_GROUP.BAMBOO_TEAM'
```

Uppercases, replaces spaces with underscores, joins with dot.

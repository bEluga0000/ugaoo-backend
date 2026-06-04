# User Creation Module

Two user types share the same creation pipeline: **Staff** (`USER_TYPE.USER`) and **Farmers**.

## Entry Points

| Path | Purpose |
|------|---------|
| `src/models/admin/users/personnelModel.ts` → `createStaff()` | Staff wrapper — calls `createUser` with `USER_TYPE_CODES.USER` |
| `src/services/userService.ts` → `createUser()` | Core creation logic for both user types |

## Input Schema (`src/types/schemas/users/staffCreation.ts`)

```ts
{
  firstName: string (min 2)
  phone: string (exactly 10 digits)
  email: string (valid email)
  department: string (UUID)
  designation: string (UUID)
  project?: string (UUID)
  state?: string (UUID) | null
  district?: string (UUID) | null
  block?: string (UUID) | null
  mbt?: string (max 50) | null
  panchayat?: string (UUID) | null
  village?: string (UUID) | null
}
```

## `createUser()` Flow

```
1. Zod parse (CreateStaffSchema)
2. [Staff only] await validateDesignationRequirements()
   — checks location hierarchy per designation (see below)
3. Promise.all:
   a. checkContactValueExists(phone)   → throws 409 if duplicate
   b. checkContactValueExists(email)   → throws 409 if duplicate
   c. validateLocation()               → parallel: findLocationExist + findPanchayatExists + findVillageExists
   d. [if input.mbt] getLatestCrpNumber() → generates MBT-/CS-/CRP- prefixed ID
4. generatePassword(): firstName[0..2] + rand + rand + DD + ms
5. db.transaction():
   ├── insertUserMaster()    → login=phone, usersystemid=crpId
   └── Promise.all:
       ├── insertUserProfile()    → name, dept, designation, crpId, locationId
       ├── assignUserRole()       → looks up role by "role.user.<tenantName>"
       ├── insertUserContact(MOBILE)  → phone
       ├── insertUserContact(EMAIL)   → email
       ├── [if state] insertUserAddress()
       └── [if project] projectAssign()
6. sendEmail(input.email, 'Account Created - Industree', html)
7. Return { staffId, crpId, designation }
```

## Designation → Location Requirements (Staff only)

| Designation | Required fields |
|-------------|----------------|
| STATE_COORDINATOR | state |
| DISTRICT_COORDINATOR | state + district |
| BLOCK_COORDINATOR | state + district + block |
| MBT_COORDINATOR | state + district + block + mbt |
| CLUSTER_SUPERVISOR | state + district + block + mbt + panchayat |
| COMMUNITY_RESOURCE_PERSON | state + district + block + mbt + panchayat + village |
| (all bamboo team roles) | + project required |

Bamboo team departments: `DEPARTMENT_CODES.BAMBOO_FIELD_TEAM`, `DEPARTMENT_CODES.BAMBOO_OPERATIONS`.

## CRP ID Generation (`getLatestCrpNumber`)

Only called when `input.mbt` is present. Generates:
- `MBT-<state>-<district>-<mbt>-<N+1>` for MBT Coordinator
- `CS-<state>-<district>-<mbt>-<N+1>` for Cluster Supervisor (CS)
- `CRP-<state>-<district>-<mbt>-<N+1>` for all others

Finds existing crpids via `ilike` to determine next sequential number. Starts at 1001 if none exist.

## Sub-models

All sub-models accept `DbOrTx` so they work inside transactions.

### `insertUserMaster` (`src/models/users/userMasterModel.ts`)
- Validates with `CreateUserMasterSchema`
- Checks `usersystemid` uniqueness if provided
- Hashes password with bcrypt
- Sets `tenant` and `createdTenant` from `userInfo.admin.tenantId`

### `insertUserProfile` (`src/models/users/userProfileModel.ts`)
- One profile per user (throws 409 if exists)
- Stores `location` as the `locationCodes` table ID returned by `findLocationExist()`
- Returns profile `id`

### `assignUserRole` (`src/models/users/roleAssignmentModel.ts`)
- Looks up role by pattern: `role.user.<tenantName>`
- Throws 404 if role not found for tenant
- Throws 409 if user already has this role

### `insertUserContact` (`src/models/users/userContactModel.ts`)
- When `isPrimaryContact=true`, first clears primary flag from all same-type contacts for the user
- Phone uses `CONTACT_TYPE_CODES.MOBILE.id`, email uses `CONTACT_TYPE_CODES.EMAIL.id`

### `insertUserAddress` (`src/models/users/userAddressModel.ts`)
- When `isPrimary=true`, first clears primary from other addresses
- `userAddressType = ADDRESS_TYPE_CODES.CORRESPONDENCE.id`
- `country = COUNTRY_CODES.INDIA.id`
- `taluk` field stores the `block` value

### `projectAssign` (`src/models/admin/masterdata/projectModel.ts`)
- Checks not already assigned (throws 409)
- Inserts into `projectParticipant` table

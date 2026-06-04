# Industree Backend — Project Skill

You are working on the **Industree backend**: an Express 5 + TypeScript + Drizzle ORM + PostgreSQL REST API. It was migrated from NestJS to Express. The goal is minimal code — no abstractions beyond what's needed.

---

## Stack at a glance

| Concern | Tool |
|---|---|
| Framework | Express 5.2 |
| Language | TypeScript 6 (strict mode OFF, but `noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns` ON) |
| ORM | Drizzle ORM 0.45 |
| Database | PostgreSQL (via `postgres` driver) |
| Validation | Zod 4 |
| Auth | JWT (jsonwebtoken) + bcrypt |
| Logging | Winston |
| Email | Nodemailer + AWS SES |
| Linting/Format | Biome (single quotes, 2-space, 100-char, semicolons) |
| Tests | Jest + supertest |

Path alias: `@/` → `src/`

---

## Architecture

### Three-layer pattern

```
Route (src/routes/)
  → Service (src/services/) for complex orchestration with transactions
  → Model (src/models/) for single-purpose DB functions
```

Routes that need only one DB operation can skip the service layer and call the model directly.

### Middleware stack (order matters)

```
CORS → loggerMiddleware → express.json() → paramNormalizer
  → express.urlencoded() → databaseMiddleware → [routes] → errorHandler
```

`databaseMiddleware` injects `req.app.locals.db`. `authMiddleware` sets `req.auth` and `req.userInfo` (full user profile decoded from JWT — no DB lookup needed on auth'd requests).

### Database typing — critical rule

```ts
// src/config/database.ts exports:
Database    // full connection
Transaction // inside db.transaction() callback
DbOrTx      // Database | Transaction ← use this in ALL model functions
```

Every model function must accept `DbOrTx` so it can be called standalone or inside a transaction.

### Route factory pattern

```ts
export function createFooRoutes(): Router {
  const router = Router()
  router.post('/', authMiddleware, adminGuard({ userTypes: ['USER_TYPE.USER'] }), async (req, res, next) => {
    try {
      const db = req.app.locals.db
      const input = FooSchema.parse(req.body)
      const result = await fooService(db, input, req.userInfo)
      sendSuccess(res, result)
    } catch (err) { next(err) }
  })
  return router
}
```

Register in `src/routes/index.ts`.

### Error handling

Throw `new AppError(ErrorCodes.X, httpStatus, message, details?)` from anywhere — the global `errorHandler` catches it. Zod errors are caught automatically. Never send error responses manually from models/services.

---

## Key domain knowledge

### User types

Two user types, same creation pipeline (`src/services/userService.ts → createUser()`):
- **Staff** (`USER_TYPE_CODES.USER`) — enters via `createStaff()` in `personnelModel`, requires designation-based location hierarchy validation, gets a CRP ID if `input.mbt` is present
- **Farmers** — same `createUser()`, different `UserTypeCode`, skips designation validation

### CRP ID format

`MBT-<state>-<district>-<mbt>-<N>` / `CS-...` / `CRP-...`. Only generated when `input.mbt` is provided. Counter starts at 1001.

### Location hierarchy

```
State → District → Block → MBT → Panchayat → Village
```

States/Districts/Blocks live in the `masterData` table. MBT, Panchayat, Village have dedicated tables. `locationCodes` table is the cross-reference for valid state+district+block+MBT combos — `findLocationExist()` queries it.

### Designation → required location fields (Staff only)

| Designation | Required |
|---|---|
| STATE_COORDINATOR | state |
| DISTRICT_COORDINATOR | state + district |
| BLOCK_COORDINATOR | state + district + block |
| MBT_COORDINATOR | state + district + block + mbt |
| CLUSTER_SUPERVISOR | + panchayat |
| COMMUNITY_RESOURCE_PERSON | + village |
| (Bamboo team depts) | + project |

### Master data

Central lookup system. Everything from designations to languages to contact types is a master data record. **Always use `src/constants/masterData.ts` constants** — never hardcode codes, IDs, or strings. Use `validateMasterData()` / `validateMasterDataBatch()` to validate foreign references.

### Role lookup pattern

Roles are looked up by pattern `role.user.<tenantName>` — not by ID. `assignUserRole()` in `roleAssignmentModel.ts` handles this.

### Soft deletes everywhere

Never hard-delete. Always: `.update(table).set({ isActive: false }).where(...)`.

### Timestamps

Use `new Date().toISOString()` for `createdDateTime`/`updatedDateTime`. Some models use `sql\`now()\`` — both work.

---

## Common patterns to follow

### Parallel DB calls before a transaction

```ts
const [a, b, c] = await Promise.all([
  checkSomethingExists(db, ...),
  validateSomethingElse(db, ...),
  getRelatedId(db, ...),
])
```

### Transaction with parallel inserts

```ts
const result = await db.transaction(async (tsx) => {
  const id = await insertMain(tsx, input, userInfo)
  const ops: Promise<any>[] = []
  ops.push(insertRelated1(tsx, { ... }, userInfo))
  ops.push(insertRelated2(tsx, { ... }, userInfo))
  await Promise.all(ops)
  return { id }
})
```

### Returning ID from insert

```ts
const [result] = await db.insert(table).values({...}).returning({ id: table.id })
return result.id  // result is already destructured — NOT result[0].id
```

### Duplicate check

```ts
const existing = await db.select({ id: table.id }).from(table).where(...).limit(1)
if (existing.length > 0) throw new AppError(ErrorCodes.DUPLICATE_ENTRY, 409, '...')
```

---

## Adding a new route/feature checklist

1. **Schema** — add Zod schema to `src/types/schemas/<domain>/`
2. **Model** — add DB function(s) to `src/models/<domain>/`, use `DbOrTx` param
3. **Service** — only if orchestrating multiple models or needs a transaction
4. **Route** — `createXyzRoutes()` factory in `src/routes/<domain>/`
5. **Register** — add to `src/routes/index.ts` under `prefix`
6. **Constants** — if new master data codes are referenced, add to `src/constants/masterData.ts`

---

## Module docs

Detailed docs are in `.claude/docs/`:
- `auth.md` — Login, JWT, UserInfo shape, token payload
- `user-creation.md` — Staff + farmer creation flow, all sub-models
- `locations.md` — State/District/Block/MBT/Panchayat/Village hierarchy
- `master-data.md` — Master data, data groups, code generation, projects
- `middleware.md` — All middleware, adminGuard options, response helpers
- `database.md` — DbOrTx, transaction patterns, query patterns
- `questions.md` — Generic question utilities, baseline/soil/land verification
- `email.md` — AWS SES, templates, error handling

---

## Commands

```bash
npm run dev          # tsx watch
npm run typecheck    # tsc --noEmit
npm run lint:fix     # biome check --write src/
npm run test:once    # single Jest run
npx jest tests/unit/services/authService.test.ts  # single test file
npm run db:push      # push schema (dev)
npm run db:generate  # generate migration
npm run db:migrate   # apply migration
```

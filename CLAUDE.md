# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server (tsx watch)
npm run typecheck    # Type check without emitting
npm run lint         # Biome lint
npm run lint:fix     # Biome lint + auto-fix
npm run format       # Biome format
npm test             # Jest watch mode
npm run test:once    # Single test run
npm run test:ci      # CI mode with coverage

# Run a single test file
npx jest tests/unit/authService.test.ts

# Database
npm run db:generate  # Generate Drizzle migrations
npm run db:migrate   # Run migrations
npm run db:push      # Push schema directly (dev only)
```

Code style is enforced by Biome: single quotes, 2-space indent, 100-char line width, semicolons always. `prebuild` runs lint + typecheck automatically before `tsc`.

## Architecture

This is an Express 5 REST API (migrated from NestJS). The stack is: **Express → Zod validation → Service → Drizzle ORM → PostgreSQL**.

### Path alias
`@/` maps to `src/` (configured in tsconfig `paths`). Use it for all internal imports.

### Request lifecycle

```
CORS → loggerMiddleware → express.json() → paramNormalizer → express.urlencoded() → databaseMiddleware → routes → errorHandler
```

- `databaseMiddleware` injects the Drizzle DB instance into `req.app.locals.db`
- `authMiddleware` verifies JWT and populates `req.auth` and `req.userInfo`
- `adminGuard(options)` handles role/designation/department/userType checks after auth

### Route pattern

Every domain exports a `createXyzRoutes()` factory returning an Express `Router`. All routers are mounted in `src/routes/index.ts` under the `API_PREFIX` env var (default `/api/v1`).

```ts
export function createFooRoutes(): Router {
  const router = Router();
  router.post('/', authMiddleware, adminGuard({ userTypes: ['USER_TYPE.USER'] }), async (req, res, next) => {
    try {
      const input = FooSchema.parse(req.body);
      const result = await fooService(db, input, req.userInfo);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });
  return router;
}
```

### Layer responsibilities

| Layer | Location | Does |
|---|---|---|
| Route | `src/routes/` | Parse + validate request, call service, send response |
| Service | `src/services/` | Orchestrate business logic, run `db.transaction()` |
| Model | `src/models/` | Single-purpose DB functions (insert, update, select) |
| Schema | `src/models/schema.ts` | Drizzle table definitions (auto-generated, do not hand-edit) |

### Database typing

- `Database` — the full Drizzle connection (`PostgresJsDatabase`)
- `Transaction` — the `tsx` callback parameter inside `db.transaction()`
- `DbOrTx = Database | Transaction` — **use this for all model functions** so they can be called both standalone and inside a transaction

All three are exported from `src/config/database.ts`.

### User creation flow

Two user types are created via the same `createUser` service (`src/services/userService.ts`):
- **Staff** (`USER_TYPE.USER`) — goes through `createStaff` in `personnelModel`, validates designation/location hierarchy, generates a CRP ID only when MBT is present
- **Farmers** — same `createUser` call with a different `UserTypeCode`

Inside the transaction, these run in parallel via `Promise.all(operations)`:
1. `insertUserMaster` — creates the login record + hashes password
2. `insertUserProfile` — name, department, designation, CRP ID
3. `assignUserRole` — looks up role by `role.user.<tenantName>` pattern
4. `insertUserContact` — phone (MOBILE) and email contacts
5. `insertUserAddress` — correspondence address
6. `projectAssign` — links user to project (if provided)

### Error handling

Throw `AppError(ErrorCodes.X, httpStatus, message, details?)` from anywhere. The global `errorHandler` middleware catches it and formats the `ApiResponse` shape. Zod errors are also caught and formatted automatically.

### Auth & JWT

`req.userInfo` (type `UserInfo` from `src/types/schemas/authSchema.ts`) is populated by `authMiddleware` and carries `userId`, `username`, `userType`, `role`, `admin.tenantId`, `admin.tenantName`, designation, department, etc. Pass it into model/service functions — don't re-query the user.

### Constants

Master data codes (designation IDs, department IDs, contact type IDs, etc.) live in `src/constants/masterData.ts`. Always use these constants rather than raw strings or hardcoded UUIDs.

### Empty directories to delete

`src/decorators/` and `src/guards/` are leftover from the NestJS migration and can be removed.

---

## Module documentation

Detailed per-module docs are in `.claude/docs/`:

| File | Covers |
|---|---|
| `auth.md` | Login flow, JWT payload, UserInfo shape, token decode |
| `user-creation.md` | Staff + farmer creation, all sub-models, CRP ID generation |
| `locations.md` | State/District/Block/MBT/Panchayat/Village hierarchy |
| `master-data.md` | Master data, data groups, code generation, projects |
| `middleware.md` | Full middleware stack, adminGuard options, response helpers |
| `database.md` | DbOrTx type, transaction patterns, soft delete, timestamps |
| `questions.md` | Generic question utilities, baseline/soil/land verification |
| `email.md` | AWS SES setup, templates, error handling |

## Project skill

Run `/backend` to load the full project skill — comprehensive context for working on this codebase including all patterns, domain rules, and a feature checklist.

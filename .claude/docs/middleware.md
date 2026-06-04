# Middleware

## Stack Order (in `src/app.ts`)

```
CORS handler
  → loggerMiddleware
  → express.json()
  → paramNormalizer
  → express.urlencoded({ extended: true })
  → databaseMiddleware
  → [routes]
  → errorHandler (last)
```

## CORS (`src/app.ts` inline)

Manual CORS — not using the `cors` package (even though it's installed). Sets headers directly:
- `Access-Control-Allow-Origin` from `config.CORS_ORIGIN`
- Handles `OPTIONS` preflight by returning 200 immediately

## `loggerMiddleware` (`src/middleware/logger.ts`)

Logs on response `finish` event. Format: `METHOD /path → STATUS in Xms`. Severity:
- `error` for 5xx
- `warn` for 4xx  
- `info` for 2xx

## `paramNormalizer` (`src/middleware/paramNormalizer.ts`)

Normalizes array query params to strings. Prevents Express from wrapping repeated params into arrays when a single value is expected.

## `databaseMiddleware` (`src/middleware/database.ts`)

Injects the Drizzle db instance: `req.app.locals.db = getDatabase()`. Routes access it via `req.app.locals.db`.

## `authMiddleware` (`src/middleware/auth.ts`)

```
1. extractToken(req) → gets Bearer token from Authorization header
2. verifyToken(token) → decodes JWT
3. Sets req.auth = { userId, username, iat, exp }
4. Sets req.userInfo = decoded UserInfo payload
5. Throws UNAUTHORIZED (401) if missing or invalid
```

`requireAuth` is an alias — use either `authMiddleware` or `requireAuth` (same function).

## `adminGuard(options)` (`src/middleware/guard.ts`)

Authorization middleware. Options:

```ts
adminGuard({
  designations?: string[]   // match req.userInfo.designation
  departments?: string[]    // match req.userInfo.department
  userTypes?: string[]      // match req.userInfo.userType
  roles?: string[]          // match req.userInfo.role.code
  tenantIds?: string[]      // match req.userInfo.admin.tenantId
  requireAll?: boolean      // AND logic (default: OR)
})
```

Returns 403 `INSUFFICIENT_PERMISSIONS` if check fails.

Shorthand exports: `designationGuard(designations[])`, `roleGuard(roles[])`, `departmentGuard(departments[])`, `userTypeGuard(types[])`.

## `errorHandler` (`src/middleware/errorHandler.ts`)

Must be mounted last. Catches:
- `AppError` — uses `.statusCode`, `.code`, `.message`, `.details`
- `ZodError` — maps to 400 with `VALIDATION_ERROR` code, formats issue list
- Unknown — 500 with `INTERNAL_SERVER_ERROR`

Also registers a 404 handler for unmatched routes.

## Response Helpers (`src/utils/response.ts`)

```ts
sendSuccess(res, data, statusCode = 200)
// → { success: true, data }

sendError(res, code, message, statusCode = 500, details?)
// → { success: false, error: { code, message, details } }
```

Use `sendSuccess`/`sendError` in routes. Throw `AppError` in services/models — the error handler calls `sendError` automatically.

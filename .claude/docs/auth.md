# Auth Module

## Routes (`src/routes/auth.ts`)

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/auth/login` | None | Login with `username`, `password`, `userType` |
| POST | `/auth/reset-password` | None | Reset password, sends email with temp password |
| GET | `/auth/profile` | JWT | Returns `req.userInfo` (full profile from token) |

Login response includes `accessToken` (JWT) and the full `UserInfo` object.

## Service (`src/services/authService.ts`)

### `login(db, { username, password, userType })`
1. Calls `findUserByUsernameAndType()` — a 10-table join query
2. `comparePassword()` (bcrypt)
3. `generateToken(userInfo)` — encodes full `UserInfo` into JWT
4. Returns `{ accessToken, user: UserInfo }`

### `resetPassword(db, { username })`
1. `resetUserPassword()` — checks user is active, returns firstname
2. Generates temp password: `firstName.slice(0,3) + rand(0-9) + rand(0-9) + DD + ms`
3. `hashPassword()` + `updateUserPassword()`
4. Sends reset email — **continues even if email fails** (swallows error intentionally)

## Model (`src/models/userModel.ts`)

### `findUserByUsernameAndType(db, username, userType)`
Joins 10 tables in one query:
- `userMaster` → `tenant` → `userProfile` → `userRoleMap` → `role`
- `locationCodes` (aliased: `stateLocAlias`, `blockLocAlias`)
- `masterData` (aliased: `stateAlias`, `blockAlias`) for address state/block
- `projectParticipant` → `project`
- `userAddress`

Returns full `UserInfo & { password }` or `null`.

## JWT (`src/utils/jwt.ts`)

Token payload = the entire `UserInfo` object. This means **no DB lookup needed on authenticated requests** — all user data lives in the token. `authMiddleware` decodes it and sets `req.userInfo`.

## UserInfo shape (`src/types/schemas/authSchema.ts`)

```ts
{
  userId, username, fullname, userType,
  admin: { userId, tenantId, tenantName },
  role: { name, code },
  designation, department, mbtCode,
  state, project, projectLabel,
  village, panchayath, blockCode
}
```

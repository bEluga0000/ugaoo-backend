# Email Module

## Client (`src/utils/email/emailClient.ts`)

AWS SES transporter (region: `us-east-1`). Credentials from env: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_SES_FROM_EMAIL`.

```ts
sendEmail(to: string, subject: string, html: string): Promise<void>
```

**Email failures are intentionally swallowed in `resetPassword`** — the password is still updated even if the email fails. In `createUser`, the email send is awaited inside the transaction after `Promise.all(operations)` completes.

## Templates

### Staff Creation (`src/utils/email/templates/staffCreationEmail.ts`)

`generateStaffCreationEmailHtml({ staffName, username, password, crpId? })`

Sent to the new staff member's email after account creation. Subject: `'Account Created - Industree'`. Contains login credentials.

### Password Reset (`src/utils/email/templates/resetPasswordEmails.ts`)

`generateResetPasswordEmailHtml({ firstname, temporaryPassword })`

Sent to `lms@industree.org.in` (hardcoded in `authService.ts`) after a password reset. Contains the temp password and a security warning.

## Environment Variables

```
AWS_ACCESS_KEY_ID
AWS_SECRET_ACCESS_KEY
AWS_SES_FROM_EMAIL
```

SES must be configured in `us-east-1`. Sender domain must be verified in SES.

import { z } from 'zod';
import { MessageResponseSchema } from './common';

export const LoginSchema = z.object({
  username: z.string().min(1, 'Username is required').trim(),
  password: z.string().min(1, 'Password is required'),
  userType: z.string().min(1, 'User type is required'),
});

export type LoginInput = z.infer<typeof LoginSchema>;

export const UserInfoSchema = z.object({
  userId: z.string(),
  username: z.string(),
  fullname: z.string().nullable(),
  userType: z.string(),
  admin: z.object({
    userId: z.string().nullable(),
    tenantId: z.string().nullable(),
    tenantName: z.string().nullable(),
  }),
  role: z.object({
    name: z.string().nullable().optional(),
    code: z.string().nullable().optional(),
  }).optional(),
  designation: z.string().nullable(),
  department: z.string().nullable(),
  mbtCode: z.string().nullable(),
  state: z.string().nullable(),
  project: z.string().nullable(),
  projectLabel: z.string().nullable(),
  village: z.string().nullable(),
  panchayath: z.string().nullable(),
  blockCode: z.string().nullable(),
});

export type UserInfo = z.infer<typeof UserInfoSchema>;

export const LoginResponseSchema = z.object({
  accessToken: z.string(),
  user: UserInfoSchema,
});

export type LoginResponse = z.infer<typeof LoginResponseSchema>;

export const ResetPasswordInputSchema = z.object({
  username: z.string().min(1, 'Username is required').trim(),
});

export type ResetPasswordInput = z.infer<typeof ResetPasswordInputSchema>;

export const ResetPasswordResponseSchema = MessageResponseSchema

export type ResetPasswordResponse = z.infer<typeof ResetPasswordResponseSchema>;

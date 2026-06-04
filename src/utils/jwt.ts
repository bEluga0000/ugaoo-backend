import jwt from 'jsonwebtoken';
import { getConfig } from '../config/env';
import { AppError, ErrorCodes } from '../types/domain';
import type { UserInfo } from '../types/schemas/authSchema';

export interface JwtPayload {
  userId: string;
  username: string;
  fullname?: string | null;
  userType?: string;
  designation?: string | null;
  department?: string | null;
  mbtCode?: string | null;
  state?: string | null;
  project?: string | null;
  projectLabel?: string | null;
  village?: string | null;
  panchayath?: string | null;
  blockCode?: string | null;
  role?: {
    name: string | null;
    code: string | null;
  };
  admin?: {
    userId: string | null;
    tenantId: string | null;
    tenantName: string | null;
  };
  iat?: number;
  exp?: number;
}

export async function generateToken(user: UserInfo): Promise<string> {
  const config = getConfig();

  const payload: JwtPayload = {
    userId: user.userId,
    username: user.username,
    fullname: user.fullname,
    userType: user.userType,
    designation: user.designation,
    department: user.department,
    mbtCode: user.mbtCode,
    state: user.state,
    project: user.project,
    projectLabel: user.projectLabel,
    village: user.village,
    panchayath: user.panchayath,
    blockCode: user.blockCode,
    role: {
      name: user.role?.name ?? null,
      code: user.role?.code ?? null,
    },
    admin: user.admin as any,
  };

  return jwt.sign(payload, config.JWT_SECRET, {
    expiresIn: '30d',
    algorithm: 'HS256',
  });
}

export async function verifyToken(token: string): Promise<JwtPayload> {
  const config = getConfig();

  try {
    const decoded = jwt.verify(token, config.JWT_SECRET, {
      algorithms: ['HS256'],
    }) as JwtPayload;

    return decoded;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Token verification failed';

    if (message.includes('expired')) {
      throw new AppError(ErrorCodes.TOKEN_EXPIRED, 401, 'Token has expired');
    }

    throw new AppError(ErrorCodes.UNAUTHORIZED, 401, 'Invalid or malformed token');
  }
}

export function extractToken(authHeader?: string): string {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError(ErrorCodes.UNAUTHORIZED, 401, 'Missing or invalid authorization header');
  }
  return authHeader.slice(7);
}
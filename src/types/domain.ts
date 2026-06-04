import { UserInfo } from "./schemas/authSchema";

export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    error?: {
      code: string;
      message: string;
      details?: unknown;
    };
  }

  
  
  export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    pages: number;
  }
  
  export interface PaginatedResponse<T> extends ApiResponse<T[]> {
    meta: PaginationMeta;
  }
  
  export class AppError extends Error {
    constructor(
      public code: string,
      public statusCode: number,
      message: string,
      public details?: unknown,
    ) {
      super(message);
      this.name = 'AppError';
    }
  }
  
  export const ErrorCodes = {
    // Auth
    INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
    UNAUTHORIZED: 'UNAUTHORIZED',
    FORBIDDEN: 'FORBIDDEN',
    TOKEN_EXPIRED: 'TOKEN_EXPIRED',
    
    // Validation
    VALIDATION_ERROR: 'VALIDATION_ERROR',
    INVALID_INPUT: 'INVALID_INPUT',
    
    // User
    USER_NOT_FOUND: 'USER_NOT_FOUND',
    USER_ALREADY_EXISTS: 'USER_ALREADY_EXISTS',
    
    // Server
    INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',

    INSUFFICIENT_PERMISSIONS : 'INSUFFICIENT_PERMISSIONS',

    DUPLICATE_ENTRY :'DUPLICATE_ENTRY',
    NOT_FOUND:'NOT_FOUND'

  } as const;

  declare global {
    namespace Express {
      interface Request {
        auth?: {
          userId: string;
          username: string;
          iat: number;
          exp: number;
        };
        userId?: string;
        userInfo?: UserInfo; 
      }
    }
  }
  
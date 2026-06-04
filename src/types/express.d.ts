import type { Request } from 'express';
import type { User } from '../models/schema';

declare global {
  namespace Express {
    interface Request {
      user?: User;
      userId?: string;
      auth?: {
        userId: string;
        username:string
        iat: number;
        exp: number;
      };
    }
    interface Application {
      locals: {
        db?: Database;
      };
    }

  }
}
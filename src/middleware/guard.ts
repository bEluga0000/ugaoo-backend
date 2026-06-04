import { Request, Response, NextFunction } from 'express';
import { AppError, ErrorCodes } from '../types/domain';
import { UserInfo } from '../types/schemas/authSchema';


export interface GuardOptions {
  designations?: string[];
  departments?: string[];
  userTypes?: string[];
  roles?: string[];  // ✅ Add role codes
  tenantIds?: string[];  // ✅ Add tenant check
  requireAll?: boolean;  // true = AND (all must match), false = OR (any can match)
}

/**
 * Extend Express Request to include user info
 */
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
      userInfo?: UserInfo;  // ✅ Add full user info
    }
  }
}

/**
 * Flexible admin guard that checks combinations of permissions
 */
export function adminGuard(options: GuardOptions) {
  return async (
    req: Request,
    _res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      if (!req.auth?.userId) {
        throw new AppError(
          ErrorCodes.UNAUTHORIZED,
          401,
          'Authentication required',
        );
      }

      // ✅ Get full user info
      const user = req.userInfo;

      if (
        !options.designations &&
        !options.departments &&
        !options.userTypes &&
        !options.roles &&
        !options.tenantIds
      ) {
        return next();
      }

      // ✅ Check each permission type
      const hasDesignation = options.designations?.includes(user?.designation || '');
      const hasDepartment = options.departments?.includes(user?.department || '');
      const hasUserType = options.userTypes?.includes(user?.userType || '');
      const hasRole = options.roles?.includes(user?.role?.code || '');
      const hasTenant = options.tenantIds?.includes(user?.admin?.tenantId || '');

      let isAuthorized = false;

      if (options.requireAll) {
        // ✅ ALL conditions must be true (AND)
        isAuthorized = true;
        if (options.designations && !hasDesignation) isAuthorized = false;
        if (options.departments && !hasDepartment) isAuthorized = false;
        if (options.userTypes && !hasUserType) isAuthorized = false;
        if (options.roles && !hasRole) isAuthorized = false;
        if (options.tenantIds && !hasTenant) isAuthorized = false;
      } else {
        // ✅ ANY condition can be true (OR)
        isAuthorized =
          hasDesignation ||
          hasDepartment ||
          hasUserType ||
          hasRole ||
          hasTenant ||
          false;
      }

      if (!isAuthorized) {
        throw new AppError(
          ErrorCodes.INSUFFICIENT_PERMISSIONS,
          403,
          'Insufficient permissions for this action',
          {
            required: {
              designations: options.designations,
              departments: options.departments,
              userTypes: options.userTypes,
              roles: options.roles,
              tenantIds: options.tenantIds,
            },
            userHas: {
              designation: user?.designation,
              department: user?.department,
              userType: user?.userType,
              role: user?.role?.code,
              tenantId: user?.admin?.tenantId,
            },
          },
        );
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}

/**
 * Shorthand guards
 */
export function designationGuard(...designations: string[]) {
  return adminGuard({ designations, requireAll: false });
}

export function departmentGuard(...departments: string[]) {
  return adminGuard({ departments, requireAll: false });
}

export function userTypeGuard(...userTypes: string[]) {
  return adminGuard({ userTypes, requireAll: false });
}

export function roleGuard(...roleCodes: string[]) {
  return adminGuard({ roles: roleCodes, requireAll: false });
}

export function tenantGuard(...tenantIds: string[]) {
  return adminGuard({ tenantIds, requireAll: false });
}
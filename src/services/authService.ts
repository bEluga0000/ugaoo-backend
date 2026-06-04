import { getLogger } from '../config/logger';
import { findUserByUsernameAndType, resetUserPassword, updateUserPassword } from '../models/userModel';
import { AppError, ErrorCodes } from '../types/domain';
import { LoginInput, LoginResponse, ResetPasswordInput, ResetPasswordResponse, UserInfo } from '../types/schemas/authSchema';
import { sendEmail } from '../utils/email/emailClient';
import { generateResetPasswordEmailHtml } from '../utils/email/templates/resetPasswordEmails';
import { generateToken } from '../utils/jwt';
import { comparePassword, hashPassword } from '../utils/password';

export async function login(db: any, input: LoginInput): Promise<LoginResponse> {
  const logger = getLogger();

  const user = await findUserByUsernameAndType(db, input.username, input.userType);

  if (!user) {
    logger.warn({
      message: 'Login failed: user not found',
      username: input.username,
      userType: input.userType,
    });
    throw new AppError(
      ErrorCodes.INVALID_CREDENTIALS,
      401,
      'Incorrect username or password!',
    );
  }

  const isPasswordValid = await comparePassword(input.password, user.password);

  if (!isPasswordValid) {
    logger.warn({
      message: 'Login failed: invalid password',
      username: input.username,
    });
    throw new AppError(
      ErrorCodes.INVALID_CREDENTIALS,
      401,
      'Incorrect username or password!',
    );
  }

  const userInfo: UserInfo = {
    userId: user.userId,
      username: user.username,
      fullname: user.fullname,
      userType: user.userType,
      admin: user.admin,
      role: user.role,
      designation: user.designation,
      department: user.department,
      mbtCode: user.mbtCode,
      state: user.state,
      project: user.project,
      projectLabel: user.projectLabel,
      village: user.village,
      panchayath: user.panchayath,
      blockCode: user.blockCode,
  };

  const accessToken = await generateToken(user);

  logger.info({
    message: 'User logged in successfully',
    userId: user.userId,
    username: user.username,
  });

  return {
    accessToken,
    user: userInfo,
  };
}

export async function resetPassword(
  db: any,
  input: ResetPasswordInput,
): Promise<ResetPasswordResponse> {
  const logger = getLogger();

  // Find user
  const user = await resetUserPassword(db, input.username);

  if (!user) {
    logger.warn({
      message: 'Password reset failed: user not found',
      username: input.username,
    });
    throw new AppError(
      ErrorCodes.USER_NOT_FOUND,
      404,
      'User not found with this username',
    );
  }

  // Generate temporary password
  const temporaryPassword = generateTemporaryPassword(user.firstname);

  // Hash password
  const hashedPassword = await hashPassword(temporaryPassword);

  // Update password in database
  await updateUserPassword(db, input.username, hashedPassword);

  // Send email
  try {
    const emailHtml = generateResetPasswordEmailHtml({
      username: input.username,
      newPassword: temporaryPassword,
      userFullName: user.firstname,
    });
    const userEmail = 'lms@industree.org.in';
    await sendEmail(userEmail, 'Password Reset - Industree', emailHtml);
  } catch (error) {
    logger.error({
      message: 'Failed to send password reset email',
      username: input.username,
      error: error instanceof Error ? error.message : String(error),
    });
    // Continue even if email fails - password is still reset
  }
  logger.info({
    message: 'Password reset successfully',
    username: input.username,
  });

  return {
    message: 'Password reset successful. Check your email for the new password.',
  };
}

/**
 * Generate temporary password
 * Format: FirstName(3 chars) + 2 random digits + day + milliseconds
 * Example: John + 42 + 25 + 123 = "Joh4225123"
 */
function generateTemporaryPassword(firstName: string | null): string {
  const now = new Date();
  const namePrefix = (firstName || 'User').replace(/\s/g, '').slice(0, 3).toUpperCase();
  const randomDigits = `${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)}`;
  const day = String(now.getDate()).padStart(2, '0');
  const milliseconds = String(now.getMilliseconds()).padStart(3, '0');

  return `${namePrefix}${randomDigits}${day}${milliseconds}`;
}
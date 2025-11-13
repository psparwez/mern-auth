import z from 'zod';
import catchErrors from '../utils/catchError';
import {
  createAccount,
  loginUser,
  refreshUserAccessToken,
  resetPassword,
  sendPasswordResetEmail,
  verifyEmail,
} from '../services/auth.service';
import { CREATED, NOT_FOUND, OK, UNAUTHORIZED } from '../constants/http';
import { clearAuthCookies, getAccessTokenCookieOptions, setAuthCookies } from '../utils/cookies';
import {
  emailSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  verificationCodeSchema,
} from '../schemas/auth.schema';
import { verifyToken } from '../utils/jwt';
import SessionModel from '../models/session.model';
import appAssert from '../utils/appAssert';
import UserModel from '../models/user.model';

export const register = catchErrors(async (req, res) => {
  // validate req
  const request = registerSchema.parse({
    ...req.body,
    userAgent: req.headers['user-agent'],
  });
  // call service
  const { user, accessToken, refreshToken } = await createAccount(request);

  // return res
  return setAuthCookies({ res, accessToken, refreshToken }).status(CREATED).json(user);
});

export const login = catchErrors(async (req, res) => {
  // validate req
  const request = loginSchema.parse({
    ...req.body,
    userAgent: req.headers['user-agent'],
  });
  // call service
  const { accessToken, refreshToken } = await loginUser(request);

  // return res
  return setAuthCookies({ res, accessToken, refreshToken }).status(OK).json({ message: 'Login successful' });
});
export const logout = catchErrors(async (req, res) => {
  const accessToken = req.cookies.accessToken;
  const { payload } = verifyToken(accessToken);
  if (payload) {
    await SessionModel.findByIdAndDelete(payload.sessionId);
  }

  return clearAuthCookies(res).status(OK).json({ message: 'Logout successful' });
});

export const refreshHandler = catchErrors(async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  appAssert(refreshToken, UNAUTHORIZED, 'Missing refresh token');

  const { accessToken, newRefreshToken } = await refreshUserAccessToken(refreshToken);

  if (newRefreshToken) {
    res.cookie('refreshToken', accessToken, getAccessTokenCookieOptions());
  }

  return res.status(OK).cookie('accessToken', accessToken, getAccessTokenCookieOptions()).json({
    message: 'Access token refreshed',
  });
});

export const verifyEmailHandler = catchErrors(async (req, res) => {
  const verificationCode = verificationCodeSchema.parse(req.params.code);

  await verifyEmail(verificationCode);

  return res.status(OK).json({ message: 'Email was successfully verified' });
});

export const sendPasswordResetHandler = catchErrors(async (req, res) => {
  const email = emailSchema.parse(req.body.email);
  const user = await UserModel.findOne({ email });

  if (!user) {
    return res.status(NOT_FOUND).json({ message: 'No account associated with this email' });
  }

  try {
    await sendPasswordResetEmail(email, res);
  } catch (error: any) {
    console.error('Password reset request failed:', error.message);
  }

  return res.status(OK).json({
    message: 'If that account exists, a password reset link has been sent.',
  });
});

export const resetPasswordHandler = catchErrors(async (req, res) => {
  const request = resetPasswordSchema.parse(req.body);

  await resetPassword(request);

  return clearAuthCookies(res).status(OK).json({ message: 'Password was reset successfully' });
});

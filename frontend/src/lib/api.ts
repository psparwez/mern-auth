/* eslint-disable @typescript-eslint/no-explicit-any */
import API from '../config/apiClient';

export const register = async (data: any) => API.post('/auth/register', data);
export const login = async (data: any) => API.post('/auth/login', data);
export const logout = async () => API.get('/auth/logout');
export const verifyEmail = async (verificationCode: string | undefined) =>
  API.get(`/auth/email/verify/${verificationCode}`);
export const sendPasswordResetEmail = async (email: any) => API.post('/auth/password/forgot', { email });
export const resetPassword = async ({ verificationCode, password }: { verificationCode: any; password: any }) =>
  API.post('/auth/password/reset', { verificationCode, password });

export const getUser = async () => API.get('/user');
export const getSessions = async () => API.get('/sessions');
export const deleteSession = async (id: any) => API.delete(`/sessions/${id}`);

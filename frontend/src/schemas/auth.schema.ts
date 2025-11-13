import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required').min(6, 'Password must be at least 6 characters'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

const passwordSchema = z
  .string()
  .min(1, 'Confirm password is required')
  .min(6, 'Password must be at least 6 characters')
  .max(255);

export const registerSchema = loginSchema
  .extend({ confirmPassword: passwordSchema })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;

export const emailSchema = z.string().email().min(1).max(255);

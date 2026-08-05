import { z } from 'zod';

import { t } from '@/shared/i18n';

export const signInSchema = z.object({
  email: z.string().min(1, t('validation.requiredEmail')).email(t('validation.invalidEmail')),
  password: z.string().min(1, t('validation.requiredPassword')),
});

export const signUpSchema = z
  .object({
    fullName: z.string().min(2, t('validation.fullNameMin')).max(50, t('validation.fullNameMax')),
    email: z.string().min(1, t('validation.requiredEmail')).email(t('validation.invalidEmail')),
    password: z
      .string()
      .min(8, t('validation.weakPasswordLength'))
      .regex(/[A-Z]/, t('validation.weakPasswordUppercase'))
      .regex(/[0-9]/, t('validation.weakPasswordNumber')),
    confirmPassword: z.string().min(1, t('validation.confirmPasswordRequired')),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: t('validation.passwordsMismatch'),
    path: ['confirmPassword'],
  });

export const sendOtpLoginSchema = z.object({
  email: z.string().min(1, t('validation.requiredEmail')).email(t('validation.invalidEmail')),
});

export const otpSchema = z.object({
  code: z
    .string()
    .min(6, t('validation.otpDigits'))
    .max(8, t('validation.otpDigits'))
    .regex(/^[0-9]+$/, t('validation.otpNumbersOnly')),
});

export type SignInFormData = z.infer<typeof signInSchema>;
export type SignUpFormData = z.infer<typeof signUpSchema>;
export type SendOtpLoginFormData = z.infer<typeof sendOtpLoginSchema>;
export type OtpFormData = z.infer<typeof otpSchema>;

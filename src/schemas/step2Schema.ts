import { z } from 'zod';

export const step2Schema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^\+?[\d\s\-().]{7,20}$/, 'Please enter a valid phone number'),
  linkedin: z
    .string()
    .optional()
    .refine(
      (val) => !val || (val.startsWith('http') && val.includes('linkedin.com')),
      { message: 'Please enter a valid LinkedIn URL (https://linkedin.com/in/...)' }
    ),
});

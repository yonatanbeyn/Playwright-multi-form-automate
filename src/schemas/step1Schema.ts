import { z } from 'zod';

export const step1Schema = z.object({
  firstName: z
    .string()
    .min(1, 'First name is required')
    .max(50, 'First name must be 50 characters or fewer'),
  lastName: z
    .string()
    .min(1, 'Last name is required')
    .max(50, 'Last name must be 50 characters or fewer'),
  dateOfBirth: z
    .string()
    .min(1, 'Date of birth is required')
    .refine((val) => !isNaN(Date.parse(val)), { message: 'Invalid date' }),
  gender: z.enum(['male', 'female', 'non-binary', 'prefer-not-to-say'], {
    errorMap: () => ({ message: 'Please select a gender' }),
  }),
});

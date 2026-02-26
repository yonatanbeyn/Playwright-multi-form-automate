import { z } from 'zod';

export const step3Schema = z.object({
  street: z
    .string()
    .min(1, 'Street address is required'),
  city: z
    .string()
    .min(1, 'City is required'),
  state: z
    .string()
    .min(1, 'State / province is required'),
  zip: z
    .string()
    .min(1, 'ZIP / postal code is required')
    .max(10, 'ZIP code must be 10 characters or fewer'),
  country: z
    .string()
    .min(1, 'Country is required'),
});

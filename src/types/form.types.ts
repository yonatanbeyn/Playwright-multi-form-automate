import { z } from 'zod';
import { step1Schema } from '../schemas/step1Schema';
import { step2Schema } from '../schemas/step2Schema';
import { step3Schema } from '../schemas/step3Schema';

export type Step1Data = z.infer<typeof step1Schema>;
export type Step2Data = z.infer<typeof step2Schema>;
export type Step3Data = z.infer<typeof step3Schema>;

export interface FormState {
  step1Data: Partial<Step1Data>;
  step2Data: Partial<Step2Data>;
  step3Data: Partial<Step3Data>;
}

export type FormAction =
  | { type: 'SET_STEP1'; payload: Step1Data }
  | { type: 'SET_STEP2'; payload: Step2Data }
  | { type: 'SET_STEP3'; payload: Step3Data }
  | { type: 'RESET' };

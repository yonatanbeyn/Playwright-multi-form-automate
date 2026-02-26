import { useState } from 'react';

interface UseMultiStepFormReturn {
  step: number;
  totalSteps: number;
  isFirst: boolean;
  isLast: boolean;
  next: () => void;
  prev: () => void;
  goTo: (index: number) => void;
}

export function useMultiStepForm(totalSteps: number): UseMultiStepFormReturn {
  const [step, setStep] = useState(0);

  const next = () => setStep((s) => Math.min(s + 1, totalSteps - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));
  const goTo = (index: number) => setStep(index);

  return {
    step,
    totalSteps,
    isFirst: step === 0,
    isLast: step === totalSteps - 1,
    next,
    prev,
    goTo,
  };
}

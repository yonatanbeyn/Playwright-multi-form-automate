import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { FormState, FormAction, Step1Data, Step2Data, Step3Data } from '../types/form.types';

const initialState: FormState = {
  step1Data: {},
  step2Data: {},
  step3Data: {},
};

function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case 'SET_STEP1':
      return { ...state, step1Data: action.payload };
    case 'SET_STEP2':
      return { ...state, step2Data: action.payload };
    case 'SET_STEP3':
      return { ...state, step3Data: action.payload };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

interface FormContextValue {
  state: FormState;
  setStep1Data: (data: Step1Data) => void;
  setStep2Data: (data: Step2Data) => void;
  setStep3Data: (data: Step3Data) => void;
  reset: () => void;
}

const FormContext = createContext<FormContextValue | undefined>(undefined);

export function FormProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const setStep1Data = (data: Step1Data) => dispatch({ type: 'SET_STEP1', payload: data });
  const setStep2Data = (data: Step2Data) => dispatch({ type: 'SET_STEP2', payload: data });
  const setStep3Data = (data: Step3Data) => dispatch({ type: 'SET_STEP3', payload: data });
  const reset = () => dispatch({ type: 'RESET' });

  return (
    <FormContext.Provider value={{ state, setStep1Data, setStep2Data, setStep3Data, reset }}>
      {children}
    </FormContext.Provider>
  );
}

export function useFormContext(): FormContextValue {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error('useFormContext must be used within FormProvider');
  return ctx;
}

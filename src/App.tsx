import React, { useState } from 'react';
import { FormProvider } from './context/FormContext';
import { useMultiStepForm } from './hooks/useMultiStepForm';
import { StepIndicator } from './components/common/StepIndicator';
import { Step1PersonalInfo } from './components/steps/Step1PersonalInfo';
import { Step2ContactDetails } from './components/steps/Step2ContactDetails';
import { Step3Address } from './components/steps/Step3Address';
import { Step4Review } from './components/steps/Step4Review';

const STEP_LABELS = ['Personal Info', 'Contact', 'Address', 'Review'];
const TOTAL_STEPS = 4;

function MultiStepForm() {
  const { step, next, prev, goTo, isFirst } = useMultiStepForm(TOTAL_STEPS);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    alert('Form submitted successfully! 🎉');
  };

  if (submitted) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">All done!</h2>
        <p className="text-gray-500 mb-6">Your information has been submitted successfully.</p>
        <button
          onClick={() => {
            setSubmitted(false);
            goTo(0);
          }}
          className="px-6 py-2 rounded-md text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition"
        >
          Start over
        </button>
      </div>
    );
  }

  return (
    <>
      <StepIndicator steps={STEP_LABELS} current={step} />

      {step === 0 && (
        <Step1PersonalInfo onNext={next} onBack={prev} isFirst={isFirst} />
      )}
      {step === 1 && (
        <Step2ContactDetails onNext={next} onBack={prev} />
      )}
      {step === 2 && (
        <Step3Address onNext={next} onBack={prev} />
      )}
      {step === 3 && (
        <Step4Review onBack={prev} onSubmit={handleSubmit} />
      )}
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-start justify-center py-12 px-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Registration Form
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Complete all steps to finish your profile.
            </p>
          </div>

          <FormProvider>
            <MultiStepForm />
          </FormProvider>
        </div>
      </div>
    </div>
  );
}

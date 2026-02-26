import React, { useState } from 'react';
import { useFormContext } from '../../context/FormContext';
import { FormHeader } from '../common/FormHeader';
import { FormNavigation } from '../common/FormNavigation';

interface Step4Props {
  onBack: () => void;
  onSubmit: () => void;
}

function ReviewSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-indigo-600 uppercase tracking-wide mb-3 pb-1 border-b border-gray-100">
        {title}
      </h3>
      <dl className="space-y-2">{children}</dl>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex justify-between text-sm">
      <dt className="text-gray-500 font-medium w-40 shrink-0">{label}</dt>
      <dd className="text-gray-900 text-right">{value || <span className="text-gray-400 italic">—</span>}</dd>
    </div>
  );
}

export function Step4Review({ onBack, onSubmit }: Step4Props) {
  const { state } = useFormContext();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { step1Data, step2Data, step3Data } = state;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((res) => setTimeout(res, 800));
    setIsSubmitting(false);
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FormHeader
        stepLabel="Step 4 of 4"
        title="Review & Submit"
        subtitle="Please confirm your details before submitting."
      />

      <div className="bg-gray-50 rounded-lg p-5 mb-2">
        <ReviewSection title="Personal Information">
          <ReviewRow label="First name" value={step1Data.firstName} />
          <ReviewRow label="Last name" value={step1Data.lastName} />
          <ReviewRow label="Date of birth" value={step1Data.dateOfBirth} />
          <ReviewRow
            label="Gender"
            value={step1Data.gender
              ?.split('-')
              .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
              .join(' ')}
          />
        </ReviewSection>

        <ReviewSection title="Contact Details">
          <ReviewRow label="Email" value={step2Data.email} />
          <ReviewRow label="Phone" value={step2Data.phone} />
          <ReviewRow label="LinkedIn" value={step2Data.linkedin ?? undefined} />
        </ReviewSection>

        <ReviewSection title="Address">
          <ReviewRow label="Street" value={step3Data.street} />
          <ReviewRow label="City" value={step3Data.city} />
          <ReviewRow label="State / Province" value={step3Data.state} />
          <ReviewRow label="ZIP / Postal code" value={step3Data.zip} />
          <ReviewRow label="Country" value={step3Data.country} />
        </ReviewSection>
      </div>

      <FormNavigation isFirst={false} isLast onBack={onBack} isSubmitting={isSubmitting} />
    </form>
  );
}

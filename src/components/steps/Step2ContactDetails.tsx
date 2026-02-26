import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step2Schema } from '../../schemas/step2Schema';
import { Step2Data } from '../../types/form.types';
import { useFormContext } from '../../context/FormContext';
import { FormHeader } from '../common/FormHeader';
import { FormInput } from '../common/FormInput';
import { FormNavigation } from '../common/FormNavigation';

interface Step2Props {
  onNext: () => void;
  onBack: () => void;
}

export function Step2ContactDetails({ onNext, onBack }: Step2Props) {
  const { state, setStep2Data } = useFormContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: state.step2Data,
  });

  const onSubmit = (data: Step2Data) => {
    setStep2Data(data);
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FormHeader
        stepLabel="Step 2 of 3"
        title="Contact Details"
        subtitle="How can we reach you?"
      />

      <div className="space-y-4">
        <FormInput
          id="email"
          label="Email address"
          type="email"
          placeholder="jane.doe@example.com"
          error={errors.email?.message}
          {...register('email')}
        />

        <FormInput
          id="phone"
          label="Phone number"
          type="tel"
          placeholder="+1 555 000 0000"
          error={errors.phone?.message}
          {...register('phone')}
        />

        <FormInput
          id="linkedin"
          label="LinkedIn URL (optional)"
          type="url"
          placeholder="https://linkedin.com/in/janedoe"
          error={errors.linkedin?.message}
          {...register('linkedin')}
        />
      </div>

      <FormNavigation isFirst={false} isLast={false} onBack={onBack} />
    </form>
  );
}

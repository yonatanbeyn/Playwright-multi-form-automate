import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step1Schema } from '../../schemas/step1Schema';
import { Step1Data } from '../../types/form.types';
import { useFormContext } from '../../context/FormContext';
import { FormHeader } from '../common/FormHeader';
import { FormInput } from '../common/FormInput';
import { FormSelect } from '../common/FormSelect';
import { FormNavigation } from '../common/FormNavigation';

const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'non-binary', label: 'Non-binary' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
];

interface Step1Props {
  onNext: () => void;
  onBack: () => void;
  isFirst: boolean;
}

export function Step1PersonalInfo({ onNext, onBack, isFirst }: Step1Props) {
  const { state, setStep1Data } = useFormContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues: state.step1Data,
  });

  const onSubmit = (data: Step1Data) => {
    setStep1Data(data);
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FormHeader
        stepLabel="Step 1 of 3"
        title="Personal Information"
        subtitle="Tell us a bit about yourself."
      />

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            id="firstName"
            label="First name"
            placeholder="Jane"
            error={errors.firstName?.message}
            {...register('firstName')}
          />
          <FormInput
            id="lastName"
            label="Last name"
            placeholder="Doe"
            error={errors.lastName?.message}
            {...register('lastName')}
          />
        </div>

        <FormInput
          id="dateOfBirth"
          label="Date of birth"
          type="date"
          error={errors.dateOfBirth?.message}
          {...register('dateOfBirth')}
        />

        <FormSelect
          id="gender"
          label="Gender"
          options={GENDER_OPTIONS}
          error={errors.gender?.message}
          {...register('gender')}
        />
      </div>

      <FormNavigation isFirst={isFirst} isLast={false} onBack={onBack} />
    </form>
  );
}

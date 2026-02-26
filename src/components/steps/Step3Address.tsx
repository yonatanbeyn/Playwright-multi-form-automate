import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step3Schema } from '../../schemas/step3Schema';
import { Step3Data } from '../../types/form.types';
import { useFormContext } from '../../context/FormContext';
import { FormHeader } from '../common/FormHeader';
import { FormInput } from '../common/FormInput';
import { FormNavigation } from '../common/FormNavigation';

interface Step3Props {
  onNext: () => void;
  onBack: () => void;
}

export function Step3Address({ onNext, onBack }: Step3Props) {
  const { state, setStep3Data } = useFormContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step3Data>({
    resolver: zodResolver(step3Schema),
    defaultValues: state.step3Data,
  });

  const onSubmit = (data: Step3Data) => {
    setStep3Data(data);
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FormHeader
        stepLabel="Step 3 of 3"
        title="Address"
        subtitle="Where are you located?"
      />

      <div className="space-y-4">
        <FormInput
          id="street"
          label="Street address"
          placeholder="123 Main St"
          error={errors.street?.message}
          {...register('street')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            id="city"
            label="City"
            placeholder="Springfield"
            error={errors.city?.message}
            {...register('city')}
          />
          <FormInput
            id="state"
            label="State / Province"
            placeholder="IL"
            error={errors.state?.message}
            {...register('state')}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            id="zip"
            label="ZIP / Postal code"
            placeholder="62701"
            error={errors.zip?.message}
            {...register('zip')}
          />
          <FormInput
            id="country"
            label="Country"
            placeholder="United States"
            error={errors.country?.message}
            {...register('country')}
          />
        </div>
      </div>

      <FormNavigation isFirst={false} isLast={false} onBack={onBack} />
    </form>
  );
}

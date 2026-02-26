import React, { InputHTMLAttributes } from 'react';
import { FormError } from './FormError';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  id: string;
}

export function FormInput({ label, error, id, ...rest }: FormInputProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        id={id}
        className={`w-full rounded-md border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${
          error
            ? 'border-red-400 focus:ring-red-400'
            : 'border-gray-300 focus:border-indigo-500'
        }`}
        {...rest}
      />
      <FormError message={error} />
    </div>
  );
}

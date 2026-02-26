import React, { SelectHTMLAttributes } from 'react';
import { FormError } from './FormError';

interface SelectOption {
  value: string;
  label: string;
}

interface FormSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
  error?: string;
  id: string;
}

export function FormSelect({ label, options, error, id, ...rest }: FormSelectProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <select
        id={id}
        className={`w-full rounded-md border px-3 py-2 text-sm shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${
          error
            ? 'border-red-400 focus:ring-red-400'
            : 'border-gray-300 focus:border-indigo-500'
        }`}
        {...rest}
      >
        <option value="">— Select —</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <FormError message={error} />
    </div>
  );
}

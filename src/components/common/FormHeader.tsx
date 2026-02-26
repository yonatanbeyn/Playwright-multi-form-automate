import React from 'react';

interface FormHeaderProps {
  title: string;
  subtitle: string;
  stepLabel: string;
}

export function FormHeader({ title, subtitle, stepLabel }: FormHeaderProps) {
  return (
    <div className="mb-6">
      <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wide mb-1">
        {stepLabel}
      </p>
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
    </div>
  );
}

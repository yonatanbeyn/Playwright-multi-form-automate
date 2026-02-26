import React from 'react';

interface FormNavigationProps {
  isFirst: boolean;
  isLast: boolean;
  onBack: () => void;
  isSubmitting?: boolean;
}

export function FormNavigation({ isFirst, isLast, onBack, isSubmitting }: FormNavigationProps) {
  return (
    <div className="flex justify-between mt-8 pt-4 border-t border-gray-200">
      <button
        type="button"
        onClick={onBack}
        disabled={isFirst}
        className={`px-5 py-2 rounded-md text-sm font-medium border transition ${
          isFirst
            ? 'border-gray-200 text-gray-300 cursor-not-allowed'
            : 'border-gray-300 text-gray-700 hover:bg-gray-50'
        }`}
      >
        Back
      </button>

      <button
        type="submit"
        disabled={isSubmitting}
        className="px-6 py-2 rounded-md text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition"
      >
        {isSubmitting ? 'Submitting…' : isLast ? 'Submit' : 'Next'}
      </button>
    </div>
  );
}

'use client';

import { Step } from '@/lib/types';

interface ProgressBarProps {
  currentStep: Step;
}

const steps: { key: Step; label: string }[] = [
  { key: 'intro', label: 'Start' },
  { key: 'details', label: 'Your Details' },
  { key: 'platforms', label: 'Platforms' },
  { key: 'review', label: 'Review' },
  { key: 'tracker', label: 'Track' },
];

export default function ProgressBar({ currentStep }: ProgressBarProps) {
  const currentIndex = steps.findIndex(s => s.key === currentStep);

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.key} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                  transition-all duration-300
                  ${index < currentIndex
                    ? 'bg-calm-600 text-white'
                    : index === currentIndex
                    ? 'bg-calm-500 text-white ring-4 ring-calm-100'
                    : 'bg-calm-100 text-calm-400'
                  }
                `}
              >
                {index < currentIndex ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  index + 1
                )}
              </div>
              <span
                className={`
                  mt-2 text-xs font-medium hidden sm:block
                  ${index <= currentIndex ? 'text-calm-700' : 'text-gray-400'}
                `}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`
                  w-12 sm:w-20 h-0.5 mx-2
                  ${index < currentIndex ? 'bg-calm-500' : 'bg-calm-100'}
                `}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

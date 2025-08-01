// src/components/TimeSelector.tsx
"use client";

import { Report } from '../types/types';
import { BoltIcon, ClockIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

interface TimeSelectorProps {
  onSelect: (category: Report['timeCategory']) => void;
  disabled?: boolean;
}

export default function TimeSelector({ onSelect, disabled = false }: TimeSelectorProps) {
  const timeOptions: { value: Report['timeCategory']; label: string; icon: React.ReactNode }[] = [
    {
      value: 'now',
      label: 'Current Outage',
      icon: <BoltIcon className="h-5 w-5" />
    },
    {
      value: '<1h',
      label: 'Within Last Hour',
      icon: <ClockIcon className="h-5 w-5" />
    },
    {
      value: '>1h',
      label: 'Earlier Today',
      icon: <ExclamationTriangleIcon className="h-5 w-5" />
    }
  ];

  return (
    <div className="mb-6 space-y-3">
      <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
        When did the outage occur?
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {timeOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onSelect(option.value)}
            disabled={disabled}
            className={`flex items-center justify-center p-4 rounded-lg border transition-all
              ${disabled 
                ? 'cursor-not-allowed opacity-50' 
                : 'hover:shadow-md hover:transform hover:-translate-y-0.5'
              }
              ${
                option.value === 'now'
                  ? 'bg-red-100 border-red-200 text-red-800 hover:bg-red-200 dark:bg-red-900/30 dark:border-red-800 dark:text-red-200 dark:hover:bg-red-900/50'
                  : 'bg-gray-50 border-gray-200 text-gray-800 hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-700'
              }`}
          >
            <span className="mr-2">{option.icon}</span>
            {option.label}
          </button>
        ))}
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Select the time period when you experienced the outage
      </p>
    </div>
  );
}
'use client';

import { useEffect } from 'react';
import { AlertCircle, RotateCcw } from '@/components/icons';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to monitoring service
    console.error('Unhandled route error:', error);
  }, [error]);

  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-4 py-16">
      <div className="w-14 h-14 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center mb-6">
        <AlertCircle className="w-7 h-7" />
      </div>

      <h1 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-900 mb-3">
        Editorial Content Unavailable
      </h1>

      <p className="text-sm text-neutral-600 max-w-md mb-8 leading-relaxed">
        We encountered a temporary disruption retrieving this story or section. Please refresh or retry.
      </p>

      <button
        onClick={() => reset()}
        className="inline-flex items-center gap-2 px-6 py-2.5 bg-black text-white text-xs font-semibold rounded-full hover:bg-neutral-800 transition-colors shadow-sm"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>Try Again</span>
      </button>
    </div>
  );
}

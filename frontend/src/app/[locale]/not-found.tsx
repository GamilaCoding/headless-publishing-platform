import Link from 'next/link';
import { ArrowLeft } from '@/components/icons';

export default function NotFound() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-4 py-16">
      <span className="font-serif text-7xl font-bold text-neutral-300 mb-4">404</span>

      <h1 className="font-serif text-3xl font-semibold text-neutral-900 mb-3">
        Story or Page Not Found
      </h1>

      <p className="text-sm text-neutral-600 max-w-md mb-8 leading-relaxed">
        The article or archive you requested does not exist or may have been relocated.
      </p>

      <Link
        href="/en"
        className="inline-flex items-center gap-2 px-6 py-2.5 bg-black text-white text-xs font-semibold rounded-full hover:bg-neutral-800 transition-colors shadow-sm"
      >
        <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
        <span>Return to Homepage</span>
      </Link>
    </div>
  );
}

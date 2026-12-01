'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from '@/components/icons';
import { Locale } from '@/types';
import { getDictionary } from '@/lib/dictionaries';

interface Props {
  locale: Locale;
}

export default function SearchBar({ locale }: Props) {
  const [query, setQuery] = useState('');
  const router = useRouter();
  const dict = getDictionary(locale);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/${locale}/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative flex items-center">
      <Search className="w-3.5 h-3.5 text-neutral-400 absolute start-3 pointer-events-none" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={dict.searchPlaceholder}
        className="w-40 sm:w-56 md:w-64 ps-8 pe-3 py-1.5 text-xs bg-neutral-200/50 hover:bg-neutral-200/80 focus:bg-white text-neutral-800 placeholder-neutral-400 rounded-full border border-transparent focus:border-neutral-300 focus:outline-none transition-all"
      />
    </form>
  );
}

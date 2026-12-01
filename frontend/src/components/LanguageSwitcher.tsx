'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Locale } from '@/types';
import { Globe } from '@/components/icons';

interface Props {
  currentLocale: Locale;
}

export default function LanguageSwitcher({ currentLocale }: Props) {
  const pathname = usePathname();
  const router = useRouter();

  const toggleLocale = () => {
    const nextLocale: Locale = currentLocale === 'en' ? 'ar' : 'en';
    
    // Replace the locale segment in the path
    let newPath = pathname;
    if (pathname.startsWith(`/${currentLocale}`)) {
      newPath = pathname.replace(`/${currentLocale}`, `/${nextLocale}`);
    } else {
      newPath = `/${nextLocale}${pathname}`;
    }

    // Set cookie for persistence
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
    router.push(newPath);
  };

  return (
    <button
      onClick={toggleLocale}
      className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium uppercase tracking-wider text-neutral-700 hover:text-black bg-neutral-200/60 hover:bg-neutral-200 rounded-full transition-colors cursor-pointer"
      title={currentLocale === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
    >
      <Globe className="w-3.5 h-3.5" />
      <span>{currentLocale === 'en' ? 'العربية' : 'EN'}</span>
    </button>
  );
}

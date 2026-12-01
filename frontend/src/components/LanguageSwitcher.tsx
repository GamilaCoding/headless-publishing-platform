'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Locale } from '@/types';
import { Globe } from '@/components/icons';

interface Props {
  currentLocale: Locale;
}

const localeOptions: { code: Locale; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'it', label: 'IT' },
  { code: 'ar', label: 'AR' },
];

function setLocaleCookie(locale: Locale) {
  document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; SameSite=Lax`;
}

export default function LanguageSwitcher({ currentLocale }: Props) {
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (nextLocale: Locale) => {
    if (nextLocale === currentLocale) return;

    let newPath = pathname;
    if (pathname.startsWith(`/${currentLocale}`)) {
      newPath = pathname.replace(`/${currentLocale}`, `/${nextLocale}`);
    } else {
      newPath = `/${nextLocale}${pathname}`;
    }

    setLocaleCookie(nextLocale);
    router.push(newPath);
  };

  return (
    <div
      className="flex items-center gap-0.5 px-1.5 py-0.5 bg-neutral-200/60 rounded-full text-[11px] font-medium"
      role="group"
      aria-label="Language switcher"
    >
      <Globe className="w-3.5 h-3.5 text-neutral-500 ms-1 me-1" />
      {localeOptions.map(({ code, label }) => {
        const active = code === currentLocale;
        return (
          <button
            key={code}
            type="button"
            onClick={() => switchLocale(code)}
            className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
              active
                ? 'bg-black text-white'
                : 'text-neutral-600 hover:text-black'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

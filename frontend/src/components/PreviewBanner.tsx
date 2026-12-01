import Link from 'next/link';
import { Locale } from '@/types';
import { getDictionary } from '@/lib/dictionaries';
import { Eye } from '@/components/icons';

interface Props {
  locale: Locale;
  isEnabled: boolean;
}

export default function PreviewBanner({ locale, isEnabled }: Props) {
  if (!isEnabled) return null;

  const dict = getDictionary(locale);

  return (
    <div className="bg-amber-500 text-black px-4 py-2 text-xs font-medium z-50 sticky top-0 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4" />
          <span>{dict.preview.bannerText}</span>
        </div>
        <Link
          href={`/api/exit-preview?redirect=/${locale}`}
          className="bg-black text-white px-3 py-1 rounded-full text-[11px] font-semibold hover:bg-neutral-800 transition-colors"
        >
          {dict.preview.exitBtn}
        </Link>
      </div>
    </div>
  );
}

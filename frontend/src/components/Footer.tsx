'use client';

import Link from 'next/link';
import { Locale } from '@/types';
import { getDictionary } from '@/lib/dictionaries';

interface Props {
  locale: Locale;
}

export default function Footer({ locale }: Props) {
  const dict = getDictionary(locale);

  return (
    <footer className="w-full bg-[#ebe9e4] border-t border-[#dedad0] mt-20 pt-16 pb-12 text-neutral-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: Newsletter Gazette */}
        <div className="bg-[#f5f4f0] rounded-2xl p-8 sm:p-10 border border-[#dedad0] mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <h3 className="font-serif text-2xl font-semibold text-neutral-900">
                {dict.footer.newsletterTitle}
              </h3>
              <p className="text-sm text-neutral-600 max-w-lg">
                {dict.footer.newsletterSubtitle}
              </p>
            </div>
            <div className="lg:col-span-5">
              <form className="flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder={dict.footer.newsletterPlaceholder}
                  className="flex-1 px-4 py-2.5 text-xs bg-white rounded-full border border-neutral-300 focus:outline-none focus:border-neutral-800"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-black text-white text-xs font-semibold rounded-full hover:bg-neutral-800 transition-colors shrink-0"
                >
                  {dict.footer.subscribeBtn}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Middle Navigation Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 text-xs">
          <div>
            <h4 className="font-serif font-bold text-neutral-900 uppercase tracking-widest mb-4">
              {dict.categories.bars}
            </h4>
            <ul className="space-y-2.5">
              <li><Link href={`/${locale}/categories/bars`} className="hover:text-black transition-colors">{dict.categories.bars}</Link></li>
              <li><Link href={`/${locale}/categories/cocktails`} className="hover:text-black transition-colors">{dict.categories.cocktails}</Link></li>
              <li><Link href={`/${locale}/categories/awards`} className="hover:text-black transition-colors">{dict.categories.awards}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-neutral-900 uppercase tracking-widest mb-4">
              {dict.categories.people}
            </h4>
            <ul className="space-y-2.5">
              <li><Link href={`/${locale}/categories/people`} className="hover:text-black transition-colors">{dict.categories.people}</Link></li>
              <li><Link href={`/${locale}/categories/brands`} className="hover:text-black transition-colors">{dict.categories.brands}</Link></li>
              <li><Link href={`/${locale}/categories/events`} className="hover:text-black transition-colors">{dict.categories.events}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-neutral-900 uppercase tracking-widest mb-4">
              {dict.footer.editorial}
            </h4>
            <ul className="space-y-2.5">
              <li><span className="cursor-default">{dict.footer.about}</span></li>
              <li><span className="cursor-default">{dict.footer.editorial}</span></li>
              <li><span className="cursor-default">{dict.footer.press}</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-neutral-900 uppercase tracking-widest mb-4">
              {dict.footer.contact}
            </h4>
            <ul className="space-y-2.5">
              <li><span className="cursor-default">{dict.footer.contact}</span></li>
              <li><span className="cursor-default">{dict.footer.privacy}</span></li>
              <li><span className="cursor-default">{dict.footer.terms}</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#dedad0] flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 gap-4">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded bg-black text-white inline-flex items-center justify-center font-serif font-bold text-xs">
              b
            </span>
            <span>{dict.siteName}</span>
          </div>
          <p>{dict.footer.rights}</p>
        </div>

      </div>
    </footer>
  );
}

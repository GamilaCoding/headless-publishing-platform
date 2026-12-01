'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Locale } from '@/types';
import { getDictionary } from '@/lib/dictionaries';
import LanguageSwitcher from './LanguageSwitcher';
import SearchBar from './SearchBar';
import { Cloud, ChevronDown, Menu, X } from '@/components/icons';

interface Props {
  locale: Locale;
}

export default function Header({ locale }: Props) {
  const dict = getDictionary(locale);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: dict.categories.latest, href: `/${locale}` },
    { label: dict.categories.bars, href: `/${locale}/categories/bars` },
    { label: dict.categories.people, href: `/${locale}/categories/people` },
    { label: dict.categories.cocktails, href: `/${locale}/categories/cocktails` },
    { label: dict.categories.awards, href: `/${locale}/categories/awards`, isNew: true },
    { label: dict.categories.brands, href: `/${locale}/categories/brands` },
    { label: dict.categories.events, href: `/${locale}/categories/events` },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#f5f4f0]/90 backdrop-blur-md border-b border-[#e5e3dc] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left: Brand Mark & Weather Pill */}
          <div className="flex items-center gap-3">
            <Link
              href={`/${locale}`}
              className="w-8 h-8 rounded-md bg-black text-white flex items-center justify-center font-serif text-lg font-bold tracking-tight hover:opacity-90 transition-opacity"
            >
              b
            </Link>

            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 text-xs text-neutral-600 bg-neutral-200/50 rounded-full border border-neutral-300/40">
              <Cloud className="w-3.5 h-3.5 text-neutral-500" />
              <span className="font-medium">16°</span>
              <ChevronDown className="w-3 h-3 text-neutral-400" />
            </div>
          </div>

          {/* Center Navigation Links (Editorial style) */}
          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-neutral-600">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-black transition-colors relative flex items-center gap-1.5"
              >
                <span>{link.label}</span>
                {link.isNew && (
                  <span className="bg-black text-[9px] text-white px-1.5 py-0.5 rounded-full font-semibold uppercase tracking-wider">
                    {dict.badgeNew}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          {/* Right Section: Search & Language Toggle */}
          <div className="flex items-center gap-3">
            <SearchBar locale={locale} />
            <LanguageSwitcher currentLocale={locale} />

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-neutral-700 hover:text-black focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#e5e3dc] bg-[#f5f4f0] px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between py-2 text-sm font-medium text-neutral-700 hover:text-black border-b border-neutral-200/50"
            >
              <span>{link.label}</span>
              {link.isNew && (
                <span className="bg-black text-[10px] text-white px-1.5 py-0.5 rounded-full font-semibold">
                  {dict.badgeNew}
                </span>
              )}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

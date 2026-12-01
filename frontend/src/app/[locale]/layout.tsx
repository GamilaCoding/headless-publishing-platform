import '../globals.css';
import { draftMode } from 'next/headers';
import { Locale } from '@/types';
import { getDictionary } from '@/lib/dictionaries';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PreviewBanner from '@/components/PreviewBanner';
import type { Metadata } from 'next';

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }, { locale: 'it' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const locale = (resolvedParams.locale as Locale) || 'en';
  const dict = getDictionary(locale);
  const ogLocale = locale === 'ar' ? 'ar_AR' : locale === 'it' ? 'it_IT' : 'en_US';

  return {
    title: {
      default: dict.siteName,
      template: `%s | ${dict.siteName}`,
    },
    description: dict.subheadline,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: '/en',
        ar: '/ar',
        it: '/it',
      },
    },
    openGraph: {
      title: dict.siteName,
      description: dict.subheadline,
      type: 'website',
      locale: ogLocale,
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const resolvedParams = await params;
  const locale = (resolvedParams.locale as Locale) || 'en';
  const isRtl = locale === 'ar';
  
  const draft = await draftMode();
  const isDraftMode = draft.isEnabled;

  return (
    <html lang={locale} dir={isRtl ? 'rtl' : 'ltr'} className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#f5f4f0] text-neutral-900 selection:bg-neutral-800 selection:text-white">
        <PreviewBanner locale={locale} isEnabled={isDraftMode} />
        <Header locale={locale} />
        
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {children}
        </main>

        <Footer locale={locale} />
      </body>
    </html>
  );
}

import Link from 'next/link';
import type { Metadata } from 'next';
import { Locale } from '@/types';
import { getArticles } from '@/lib/strapi';
import { getDictionary } from '@/lib/dictionaries';
import ArticleCard from '@/components/ArticleCard';
import { ArrowLeft } from '@/components/icons';

interface Props {
  params: Promise<{
    locale: string;
  }>;
  searchParams: Promise<{
    q?: string;
  }>;
}

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const resolvedSearch = await searchParams;
  const query = resolvedSearch.q || '';

  return {
    title: query ? `Search: "${query}"` : 'Search Articles',
  };
}

export default async function SearchPage({ params, searchParams }: Props) {
  const resolvedParams = await params;
  const resolvedSearch = await searchParams;
  const locale = (resolvedParams.locale as Locale) || 'en';
  const query = resolvedSearch.q || '';
  const dict = getDictionary(locale);

  const articles = query ? await getArticles({ locale, search: query }) : [];

  return (
    <div className="space-y-10 pb-16">
      <div className="border-b border-[#dedad0] pb-6 space-y-4">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
          <span>{dict.backToHome}</span>
        </Link>

        <div>
          <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-500">
            {dict.searchResultsFor}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-900 mt-1">
            &ldquo;{query}&rdquo;
          </h1>
          <p className="text-xs text-neutral-500 mt-2">
            {articles.length} stories discovered
          </p>
        </div>
      </div>

      {articles.length === 0 ? (
        <div className="py-16 text-center text-neutral-500">
          <p className="text-sm">{dict.noArticlesFound}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}

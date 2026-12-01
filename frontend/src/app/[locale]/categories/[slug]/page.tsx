import Link from 'next/link';
import type { Metadata } from 'next';
import { Locale } from '@/types';
import { getArticles, getCategories } from '@/lib/strapi';
import { getDictionary } from '@/lib/dictionaries';
import ArticleCard from '@/components/ArticleCard';
import { ArrowLeft } from '@/components/icons';

interface Props {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const categories = await getCategories('en');
  return [
    ...categories.map((c) => ({ locale: 'en', slug: c.slug })),
    ...categories.map((c) => ({ locale: 'ar', slug: c.slug })),
    ...categories.map((c) => ({ locale: 'it', slug: c.slug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const locale = (resolvedParams.locale as Locale) || 'en';
  const slug = resolvedParams.slug;
  const categories = await getCategories(locale);
  const category = categories.find((c) => c.slug === slug);

  if (!category) return { title: 'Category Not Found' };

  return {
    title: `${category.name} | Archive`,
    description: category.description || `Read curated stories in ${category.name}`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const resolvedParams = await params;
  const locale = (resolvedParams.locale as Locale) || 'en';
  const slug = resolvedParams.slug;
  const dict = getDictionary(locale);

  const isLatest = slug === 'latest';
  const categories = await getCategories(locale);
  const category = isLatest
    ? {
        id: 0,
        name: dict.latestStories,
        slug: 'latest',
        description: dict.subheadline,
      }
    : categories.find((c) => c.slug === slug) || {
        id: 99,
        name: slug.charAt(0).toUpperCase() + slug.slice(1),
        slug,
        description: '',
      };

  const articles = await getArticles(isLatest ? { locale } : { locale, categorySlug: slug });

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
            {dict.featuredBadge}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-900 mt-1">
            {category.name}
          </h1>
          {category.description && (
            <p className="text-sm text-neutral-600 mt-2 max-w-xl">{category.description}</p>
          )}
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

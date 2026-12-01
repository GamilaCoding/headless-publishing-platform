import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { draftMode } from 'next/headers';
import type { Metadata } from 'next';
import { Locale } from '@/types';
import { getArticleBySlug, getArticles } from '@/lib/strapi';
import { getDictionary } from '@/lib/dictionaries';
import ArticleCard from '@/components/ArticleCard';
import { ArrowLeft, Clock, Calendar } from '@/components/icons';

interface Props {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const [enArticles, arArticles, itArticles] = await Promise.all([
    getArticles({ locale: 'en' }),
    getArticles({ locale: 'ar' }),
    getArticles({ locale: 'it' }),
  ]);

  return [
    ...enArticles.map((a) => ({ locale: 'en', slug: a.slug })),
    ...arArticles.map((a) => ({ locale: 'ar', slug: a.slug })),
    ...itArticles.map((a) => ({ locale: 'it', slug: a.slug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const locale = (resolvedParams.locale as Locale) || 'en';
  const article = await getArticleBySlug(resolvedParams.slug, { locale });

  if (!article) {
    return { title: 'Story Not Found' };
  }

  const title = article.seo?.title || article.title;
  const description = article.seo?.description || article.excerpt;

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/articles/${article.slug}`,
      languages: {
        en: `/en/articles/${article.slug}`,
        ar: `/ar/articles/${article.slug}`,
        it: `/it/articles/${article.slug}`,
      },
    },
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      images: [
        {
          url: article.coverUrl,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [article.coverUrl],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const resolvedParams = await params;
  const locale = (resolvedParams.locale as Locale) || 'en';
  const slug = resolvedParams.slug;
  const dict = getDictionary(locale);

  const draft = await draftMode();
  const isDraft = draft.isEnabled;

  const article = await getArticleBySlug(slug, { locale, isDraft });

  if (!article) {
    notFound();
  }

  // Fetch related articles from same category
  const allArticles = await getArticles({ locale });
  const relatedArticles = allArticles
    .filter((a) => a.id !== article.id && a.category.slug === article.category.slug)
    .slice(0, 3);

  return (
    <article className="max-w-4xl mx-auto space-y-10 pb-16">
      
      {/* Back Link & Category */}
      <div className="flex items-center justify-between border-b border-[#dedad0] pb-4">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
          <span>{dict.backToHome}</span>
        </Link>

        <Link
          href={`/${locale}/categories/${article.category.slug}`}
          className="text-xs font-semibold uppercase tracking-widest text-neutral-800 bg-[#ebe9e4] px-3 py-1 rounded-full hover:bg-neutral-300 transition-colors"
        >
          {article.category.name}
        </Link>
      </div>

      {/* Article Header */}
      <header className="space-y-6">
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.2]">
          {article.title}
        </h1>

        <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-light">
          {article.excerpt}
        </p>

        {/* Metadata & Author Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[#dedad0] text-xs text-neutral-600">
          <div className="flex items-center gap-3">
            {article.author.avatarUrl ? (
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-neutral-300" style={{ position: 'relative' }}>
                <Image
                  src={article.author.avatarUrl}
                  alt={article.author.name}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-full bg-neutral-800 text-white flex items-center justify-center font-bold text-xs">
                {article.author.name.charAt(0)}
              </div>
            )}
            <div>
              <p className="font-semibold text-neutral-900">{article.author.name}</p>
              <p className="text-[11px] text-neutral-500">{article.author.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-neutral-500 uppercase tracking-wider">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {article.publishedAt}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readingTime} {dict.minRead}
            </span>
          </div>
        </div>
      </header>

      {/* Featured Cover Image */}
      <div className="relative aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm bg-neutral-200" style={{ position: 'relative' }}>
        <Image
          src={article.coverUrl}
          alt={article.title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 896px"
          className="object-cover"
        />
      </div>

      {/* Editorial Article Body */}
      <div className="prose prose-neutral max-w-none text-neutral-800 text-base sm:text-lg leading-relaxed sm:leading-8 space-y-6 pt-4">
        {article.content.split('\n\n').map((paragraph, index) => {
          const trimmed = paragraph.trim();
          if (trimmed.startsWith('# ')) {
            return (
              <h2 key={index} className="font-serif text-2xl sm:text-3xl font-semibold text-neutral-900 pt-6">
                {trimmed.replace('# ', '')}
              </h2>
            );
          }
          if (trimmed.startsWith('## ')) {
            return (
              <h3 key={index} className="font-serif text-xl sm:text-2xl font-semibold text-neutral-900 pt-4">
                {trimmed.replace('## ', '')}
              </h3>
            );
          }
          if (trimmed.startsWith('### ')) {
            return (
              <h4 key={index} className="font-serif text-lg sm:text-xl font-medium text-neutral-900 pt-2">
                {trimmed.replace('### ', '')}
              </h4>
            );
          }
          if (trimmed.startsWith('> ')) {
            return (
              <blockquote
                key={index}
                className="font-serif text-xl sm:text-2xl italic text-neutral-800 ps-6 border-s-4 border-black my-8 py-2"
              >
                {trimmed.replace('> ', '')}
              </blockquote>
            );
          }
          if (trimmed.length === 0) return null;

          return (
            <p key={index} className="text-neutral-700 leading-relaxed font-light">
              {trimmed}
            </p>
          );
        })}
      </div>

      {/* Author Bio Card */}
      <div className="bg-[#eeece6] rounded-2xl p-6 sm:p-8 border border-[#dedad0] flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-start">
        {article.author.avatarUrl && (
          <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-neutral-300" style={{ position: 'relative' }}>
            <Image
              src={article.author.avatarUrl}
              alt={article.author.name}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div className="space-y-2">
          <div className="text-xs uppercase tracking-widest text-neutral-500">{dict.writtenBy}</div>
          <h3 className="font-serif text-lg font-bold text-neutral-900">{article.author.name}</h3>
          <p className="text-xs text-neutral-600 leading-relaxed max-w-xl">{article.author.bio}</p>
        </div>
      </div>

      {/* Related Stories */}
      {relatedArticles.length > 0 && (
        <div className="pt-12 border-t border-[#dedad0] space-y-6">
          <h2 className="font-serif text-2xl font-semibold text-neutral-900">
            {dict.featuredContent}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedArticles.map((item) => (
              <ArticleCard key={item.id} article={item} locale={locale} />
            ))}
          </div>
        </div>
      )}

    </article>
  );
}

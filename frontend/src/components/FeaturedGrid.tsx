import { Article, Locale } from '@/types';
import { getDictionary } from '@/lib/dictionaries';
import ArticleCard from './ArticleCard';
import { ChevronDown } from '@/components/icons';

interface Props {
  locale: Locale;
  articles: Article[];
}

export default function FeaturedGrid({ locale, articles }: Props) {
  const dict = getDictionary(locale);

  return (
    <section className="w-full mt-12 sm:mt-16">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#dedad0] mb-8">
        <h2 className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-neutral-800">
          {dict.featuredContent}
        </h2>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex items-center gap-1.5 px-3 py-1 text-xs text-neutral-700 bg-white border border-[#dedad0] rounded-full hover:bg-neutral-50 transition-colors shadow-2xs"
          >
            <span>{dict.featuredBadge}</span>
            <ChevronDown className="w-3 h-3 text-neutral-500" />
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} locale={locale} />
        ))}
      </div>
    </section>
  );
}

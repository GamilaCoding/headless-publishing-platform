import Link from 'next/link';
import Image from 'next/image';
import { Article, Locale } from '@/types';
import { getDictionary } from '@/lib/dictionaries';
import { Clock } from '@/components/icons';

interface Props {
  article: Article;
  locale: Locale;
}

export default function ArticleCard({ article, locale }: Props) {
  const dict = getDictionary(locale);

  return (
    <article className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-[#e5e3dc] hover:shadow-lg transition-all duration-300">
      <Link
        href={`/${locale}/articles/${article.slug}`}
        className="block relative aspect-[16/10] w-full overflow-hidden bg-neutral-100"
        style={{ position: 'relative' }}
      >
        <Image
          src={article.coverUrl}
          alt={article.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 start-3">
          <span className="bg-white/90 backdrop-blur-sm text-neutral-800 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs">
            {article.category.name}
          </span>
        </div>
      </Link>

      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center gap-2 text-[11px] text-neutral-400 uppercase tracking-wider mb-2">
            <span>{article.publishedAt}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {article.readingTime} {dict.minRead}
            </span>
          </div>

          <Link href={`/${locale}/articles/${article.slug}`}>
            <h3 className="font-serif text-lg font-semibold text-neutral-900 group-hover:text-neutral-600 transition-colors line-clamp-2 leading-snug mb-2">
              {article.title}
            </h3>
          </Link>

          <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
            {article.excerpt}
          </p>
        </div>

        <div className="pt-4 mt-4 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
          <span>{article.author.name}</span>
          <Link
            href={`/${locale}/articles/${article.slug}`}
            className="font-medium text-black group-hover:underline text-[11px] uppercase tracking-wider"
          >
            {dict.viewAll} →
          </Link>
        </div>
      </div>
    </article>
  );
}

import Link from 'next/link';
import Image from 'next/image';
import { Article, Locale } from '@/types';
import { getDictionary } from '@/lib/dictionaries';
import { ArrowUpRight, ArrowRight } from '@/components/icons';

interface Props {
  locale: Locale;
  latestArticles: Article[];
}

export default function HeroSection({ locale, latestArticles }: Props) {
  const dict = getDictionary(locale);

  // Take first 3 stories for the right-hand column
  const sidebarStories = latestArticles.slice(0, 3);
  const featuredArticle = latestArticles[0];

  return (
    <section className="w-full">
      <div className="bg-[#eeece6] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border border-[#dedad0] shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Editorial Headline & Philosophy CTA */}
          <div className="lg:col-span-4 flex flex-col justify-center space-y-6">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-neutral-900 leading-[1.15]">
              {dict.tagline}
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-sm">
              {dict.subheadline}
            </p>
            <div>
              <Link
                href={`/${locale}/categories/bars`}
                className="inline-flex items-center justify-center px-6 py-2.5 bg-black text-white text-xs font-medium rounded-full hover:bg-neutral-800 transition-colors tracking-wide"
              >
                {dict.heroCta}
              </Link>
            </div>
          </div>

          {/* Center Column: Hero Photography Image */}
          <div className="lg:col-span-4 relative" style={{ position: 'relative' }}>
            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-md" style={{ position: 'relative' }}>
              <Image
                src={
                  featuredArticle?.coverUrl ||
                  'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80'
                }
                alt={featuredArticle?.title || 'Editorial Feature'}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating thumbnail accent */}
            <div
              className="hidden sm:block absolute -bottom-4 -end-4 w-20 h-20 rounded-xl overflow-hidden shadow-lg border-2 border-[#eeece6]"
              style={{ position: 'absolute' }}
            >
              <Image
                src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=400&q=80"
                alt="Aesthetic cocktail glass"
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Latest Stories List */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full space-y-5">
            {/* Header with VIEW ALL */}
            <div className="flex items-center justify-between pb-3 border-b border-neutral-300/70">
              <h2 className="text-sm font-semibold tracking-wider uppercase text-neutral-800">
                {dict.latestStories}
              </h2>
              <Link
                href={`/${locale}/categories/latest`}
                className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 hover:text-black transition-colors px-2 py-0.5 rounded-full border border-neutral-300"
              >
                <span>{dict.viewAll}</span>
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>

            {/* Story Items */}
            <div className="divide-y divide-neutral-300/50 space-y-4">
              {sidebarStories.map((story, idx) => (
                <article key={story.id} className={idx > 0 ? 'pt-4' : ''}>
                  <div className="group cursor-pointer">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/${locale}/articles/${story.slug}`} className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-serif text-sm sm:text-base font-semibold text-neutral-900 group-hover:text-neutral-600 transition-colors leading-snug line-clamp-2">
                            {story.title}
                          </h3>
                          {story.isNew && (
                            <span className="shrink-0 bg-rose-100 text-rose-800 text-[9px] font-semibold px-1.5 py-0.5 rounded-full">
                              {dict.badgeNew}
                            </span>
                          )}
                        </div>
                      </Link>
                      <Link
                        href={`/${locale}/articles/${story.slug}`}
                        className="text-neutral-400 group-hover:text-black group-hover:translate-x-0.5 transition-all p-0.5"
                      >
                        <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                      </Link>
                    </div>

                    <div className="text-[11px] text-neutral-500 uppercase tracking-wider mt-1">
                      {story.publishedAt}
                    </div>

                    {story.excerpt && idx === 0 && (
                      <p className="text-xs text-neutral-600 mt-2 line-clamp-2 leading-relaxed">
                        {story.excerpt}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

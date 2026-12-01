import { draftMode } from 'next/headers';
import { Locale } from '@/types';
import { getArticles } from '@/lib/strapi';
import HeroSection from '@/components/HeroSection';
import FeaturedGrid from '@/components/FeaturedGrid';

interface Props {
  params: Promise<{
    locale: string;
  }>;
}

export default async function HomePage({ params }: Props) {
  const resolvedParams = await params;
  const locale = (resolvedParams.locale as Locale) || 'en';

  const draft = await draftMode();
  const isDraft = draft.isEnabled;

  // Fetch articles on the server
  const articles = await getArticles({ locale, isDraft });
  const featuredArticles = articles.filter((a) => a.featured);

  return (
    <div className="space-y-12">
      {/* Editorial Magazine Hero Section */}
      <HeroSection locale={locale} latestArticles={articles} />

      {/* Featured Content Carousel / Grid */}
      <FeaturedGrid locale={locale} articles={featuredArticles.length > 0 ? featuredArticles : articles} />
    </div>
  );
}

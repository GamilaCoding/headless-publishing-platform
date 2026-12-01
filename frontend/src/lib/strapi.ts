import { Article, Category, Locale } from '@/types';
import { mockArticles, mockCategories } from './mockData';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || '';
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

interface StrapiCategoryRaw {
  id: number;
  name?: string;
  slug?: string;
  description?: string;
  attributes?: {
    name?: string;
    slug?: string;
    description?: string;
  };
}

interface StrapiArticleRaw {
  id: number;
  documentId?: string;
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  coverUrl?: string;
  featured?: boolean;
  isNew?: boolean;
  readingTime?: number;
  publishedAt?: string;
  createdAt?: string;
  locale?: string;
  seo_title?: string;
  seo_description?: string;
  cover?: { data?: { attributes?: { url?: string } } };
  category?: { data?: StrapiCategoryRaw };
  author?: {
    data?: {
      id: number;
      attributes?: { name?: string; slug?: string; role?: string };
    };
  };
  attributes?: Omit<StrapiArticleRaw, 'id' | 'documentId' | 'attributes'>;
}

interface FetchArticlesOptions {
  locale?: Locale;
  categorySlug?: string;
  search?: string;
  featured?: boolean;
  limit?: number;
  isDraft?: boolean;
}

function getEffectiveStrapiUrl(): string | null {
  if (STRAPI_URL) return STRAPI_URL;
  if (process.env.NODE_ENV !== 'production') return 'http://localhost:1337';
  return null;
}

/**
 * Fetches a list of articles with filters, localization, and draft support
 */
export async function getArticles(options: FetchArticlesOptions = {}): Promise<Article[]> {
  const {
    locale = 'en',
    categorySlug,
    search,
    featured,
    limit,
    isDraft = false,
  } = options;

  const baseUrl = getEffectiveStrapiUrl();

  if (baseUrl) {
    try {
      const params = new URLSearchParams();
      params.set('populate', '*');
      params.set('locale', locale);
      params.set('sort', 'publishedAt:desc');

      if (isDraft) {
        params.set('publicationState', 'preview');
      }

      if (categorySlug) {
        params.set('filters[category][slug][$eq]', categorySlug);
      }

      if (featured !== undefined) {
        params.set('filters[featured][$eq]', String(featured));
      }

      if (search) {
        params.set('filters[$or][0][title][$containsi]', search);
        params.set('filters[$or][1][excerpt][$containsi]', search);
      }

      if (limit) {
        params.set('pagination[pageSize]', String(limit));
      }

      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };

      if (STRAPI_TOKEN) {
        headers['Authorization'] = `Bearer ${STRAPI_TOKEN}`;
      }

      const res = await fetch(`${baseUrl}/api/articles?${params.toString()}`, {
        headers,
        next: isDraft ? { revalidate: 0 } : { tags: ['articles'], revalidate: 60 },
        cache: isDraft ? 'no-store' : 'default',
      });

      if (res.ok) {
        const json = (await res.json()) as { data?: StrapiArticleRaw[] };
        if (json.data && Array.isArray(json.data) && json.data.length > 0) {
          return json.data.map((item) => formatStrapiArticle(item, locale, baseUrl));
        }
      }
    } catch {
      // Use local seed data when CMS is offline
    }
  }

  let results = mockArticles.filter((a) => a.locale === locale);

  if (categorySlug) {
    results = results.filter((a) => a.category.slug === categorySlug);
  }

  if (featured !== undefined) {
    results = results.filter((a) => a.featured === featured);
  }

  if (search) {
    const q = search.toLowerCase();
    results = results.filter(
      (a) => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
    );
  }

  if (limit) {
    results = results.slice(0, limit);
  }

  return results;
}

/**
 * Fetches an article by its slug with draft mode support
 */
export async function getArticleBySlug(
  slug: string,
  options: { locale?: Locale; isDraft?: boolean } = {}
): Promise<Article | null> {
  const { locale = 'en', isDraft = false } = options;
  const baseUrl = getEffectiveStrapiUrl();

  if (baseUrl) {
    try {
      const params = new URLSearchParams();
      params.set('populate', '*');
      params.set('locale', locale);
      params.set('filters[slug][$eq]', slug);

      if (isDraft) {
        params.set('publicationState', 'preview');
      }

      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };

      if (STRAPI_TOKEN) {
        headers['Authorization'] = `Bearer ${STRAPI_TOKEN}`;
      }

      const res = await fetch(`${baseUrl}/api/articles?${params.toString()}`, {
        headers,
        next: isDraft ? { revalidate: 0 } : { tags: [`article-${slug}`, 'articles'], revalidate: 60 },
        cache: isDraft ? 'no-store' : 'default',
      });

      if (res.ok) {
        const json = (await res.json()) as { data?: StrapiArticleRaw[] };
        if (json.data && json.data.length > 0) {
          return formatStrapiArticle(json.data[0], locale, baseUrl);
        }
      }
    } catch {
      // Fall back to local seed data
    }
  }

  const found = mockArticles.find((a) => a.slug === slug && a.locale === locale);
  return found || mockArticles.find((a) => a.slug === slug) || null;
}

/**
 * Fetches list of categories
 */
export async function getCategories(locale: Locale = 'en'): Promise<Category[]> {
  const baseUrl = getEffectiveStrapiUrl();

  if (baseUrl) {
    try {
      const headers: HeadersInit = { 'Content-Type': 'application/json' };
      if (STRAPI_TOKEN) headers['Authorization'] = `Bearer ${STRAPI_TOKEN}`;

      const res = await fetch(`${baseUrl}/api/categories?locale=${locale}&populate=*`, {
        headers,
        next: { tags: ['categories'], revalidate: 3600 },
      });

      if (res.ok) {
        const json = (await res.json()) as { data?: StrapiCategoryRaw[] };
        if (json.data && Array.isArray(json.data) && json.data.length > 0) {
          return json.data.map((c) => ({
            id: c.id,
            name: c.attributes?.name || c.name || '',
            slug: c.attributes?.slug || c.slug || '',
            description: c.attributes?.description || c.description,
          }));
        }
      }
    } catch {
      // Fall back to local categories
    }
  }

  return mockCategories;
}

/**
 * Transforms Strapi API payload into clean Article type
 */
function formatStrapiArticle(item: StrapiArticleRaw, locale: Locale, baseUrl: string): Article {
  const attrs = item.attributes || item;

  let coverUrl =
    attrs.coverUrl ||
    'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80';
  if (attrs.cover?.data?.attributes?.url) {
    coverUrl = `${baseUrl}${attrs.cover.data.attributes.url}`;
  }

  return {
    id: item.id,
    documentId: item.documentId,
    title: attrs.title || '',
    slug: attrs.slug || '',
    excerpt: attrs.excerpt || '',
    content: attrs.content || '',
    coverUrl,
    featured: Boolean(attrs.featured),
    isNew: Boolean(attrs.isNew),
    readingTime: attrs.readingTime || 5,
    publishedAt: attrs.publishedAt || attrs.createdAt || new Date().toISOString(),
    locale: (attrs.locale as Locale) || locale,
    category: {
      id: attrs.category?.data?.id || 1,
      name: attrs.category?.data?.attributes?.name || 'Cocktails',
      slug: attrs.category?.data?.attributes?.slug || 'cocktails',
    },
    author: {
      id: attrs.author?.data?.id || 1,
      name: attrs.author?.data?.attributes?.name || 'Staff Editor',
      slug: attrs.author?.data?.attributes?.slug || 'staff-editor',
      role: attrs.author?.data?.attributes?.role || 'Contributor',
    },
    seo: {
      title: attrs.seo_title,
      description: attrs.seo_description,
    },
  };
}

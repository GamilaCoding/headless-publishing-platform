export type Locale = 'en' | 'ar' | 'it';

export interface Author {
  id: number;
  name: string;
  slug: string;
  role: string;
  bio?: string;
  avatarUrl?: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
}

export interface Article {
  id: number;
  documentId?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverUrl: string;
  featured?: boolean;
  isNew?: boolean;
  readingTime: number;
  publishedAt: string;
  locale: Locale;
  category: Category;
  author: Author;
  seo?: {
    title?: string;
    description?: string;
  };
}

export interface StrapiPaginationMeta {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface StrapiApiResponse<T> {
  data: T;
  meta?: {
    pagination?: StrapiPaginationMeta;
  };
}

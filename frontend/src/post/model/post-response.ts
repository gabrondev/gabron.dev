import type { Locale } from '@/i18n/locale';

export interface TagResponse {
  id: string;
  name: string;
  slug: string;
  alternates: Record<Locale, string>;
}

export interface PostListItemResponse {
  id: string;
  locale: Locale;
  title: string;
  slug: string;
  description: string;
  alternates: Record<Locale, string>;
  publishedAt: string;
  updatedAt: string;
  tags: TagResponse[];
}

export interface PostResponse extends PostListItemResponse {
  content: string;
}

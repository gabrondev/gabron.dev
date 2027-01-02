import type { Locale } from '@/i18n/locale';
import type { TagReferenceResponse } from '@/tag/model/tag-response';

export interface PostListItemResponse {
  id: string;
  locale: Locale;
  title: string;
  slug: string;
  description: string;
  alternates: Record<Locale, string>;
  publishedAt: string;
  updatedAt: string;
  tags: TagReferenceResponse[];
}

export interface PostDetailsResponse extends PostListItemResponse {
  content: string;
  headings: readonly PostHeadingResponse[];
}

export interface PostHeadingResponse {
  id: string;
  text: string;
  level: 1 | 2 | 3 | 4 | 5 | 6;
}

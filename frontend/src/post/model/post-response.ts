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
}

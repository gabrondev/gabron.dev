import type { Locale, Localized, PostHeading } from '@gabron/core';
import type { TagReferenceDto } from '../../tag/dto/tag-response-dto.js';

export interface PostListItemDto {
  id: string;
  locale: Locale;
  title: string;
  slug: string;
  description: string;
  alternates: Localized<string>;
  publishedAt: string;
  updatedAt: string;
  tags: TagReferenceDto[];
}

export interface PostDetailsDto extends PostListItemDto {
  content: string;
  headings: readonly PostHeading[];
}

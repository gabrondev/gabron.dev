import type { Locale, Localized } from '@gabron/core';
import { TagResponseDto } from '../../tag/dto/tag-response-dto.js';

export interface PostListItemDto {
  id: string;
  locale: Locale;
  title: string;
  slug: string;
  description: string;
  alternates: Localized<string>;
  publishedAt: string;
  updatedAt: string;
  tags: TagResponseDto[];
}

export interface PostResponseDto extends PostListItemDto {
  content: string;
}

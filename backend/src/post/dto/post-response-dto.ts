import type { Locale, Localized } from '@gabron/core';

export interface TagResponseDto {
  id: string;
  name: string;
  slug: string;
  alternates: Localized<string>;
}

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

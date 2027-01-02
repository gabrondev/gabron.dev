import type { Locale, Post, PublishedPostListItem } from '@gabron/core';

import type { PostListItemDto, PostDetailsDto } from '../dto/post-response-dto.js';

import { toTagReferenceDto } from '../../tag/mapper/tag-response.mapper.js';

export function toPostListItemDto(
  post: Post | PublishedPostListItem,
  locale: Locale,
): PostListItemDto {
  if (!post.publishedAt || ('status' in post && post.status !== 'PUBLISHED')) {
    throw new Error('Expected a published post.');
  }

  const ptBrSlug = post.translations['pt-BR'].slug;
  const enSlug = post.translations.en.slug;

  if (!ptBrSlug || !enSlug) {
    throw new Error('Expected slugs for all supported locales.');
  }

  const translation = post.translations[locale];

  const alternates = {
    'pt-BR': ptBrSlug,
    en: enSlug,
  };

  return {
    id: post.id,
    locale,
    title: translation.title,
    slug: alternates[locale],
    description: translation.description,
    alternates,
    publishedAt: post.publishedAt.toISOString(),
    updatedAt: post.updatedAt.toISOString(),
    tags: post.tags.map((tag) => toTagReferenceDto(tag, locale)),
  };
}

export function toPostDetailsDto(post: Post, locale: Locale): PostDetailsDto {
  return {
    ...toPostListItemDto(post, locale),
    content: post.translations[locale].content,
    headings: post.translations[locale].headings,
  };
}

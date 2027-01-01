import type { Locale, Post } from '@gabron/core';
import type { PostListItemDto, PostResponseDto } from '../dto/post-response-dto.js';
import { toTagResponseDto } from '../../tag/mapper/tag-response.mapper.js';

export function toPostListItemDto(post: Post, locale: Locale): PostListItemDto {
  if (post.status !== 'PUBLISHED' || !post.publishedAt) {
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
    tags: post.tags.map((tag) => toTagResponseDto(tag, locale)),
  };
}

export function toPostResponseDto(post: Post, locale: Locale): PostResponseDto {
  return {
    ...toPostListItemDto(post, locale),
    content: post.translations[locale].content,
  };
}

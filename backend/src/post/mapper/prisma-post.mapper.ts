import {
  Post,
  type PostTranslation,
  type PostHeading,
  type PublishedPostListItem,
} from '@gabron/core';
import { toLocalized } from '../../database/prisma-locale.js';
import type { Prisma } from '../../generated/prisma/client.js';
import { tagInclude, toDomainTag } from '../../tag/mapper/prisma-tag.mapper.js';

export const postInclude = {
  translations: true,
  tags: {
    include: tagInclude,
  },
} as const satisfies Prisma.PostInclude;

export const postListItemSelect = {
  id: true,
  status: true,
  publishedAt: true,
  updatedAt: true,
  translations: {
    select: {
      locale: true,
      title: true,
      slug: true,
      description: true,
    },
  },
  tags: {
    include: tagInclude,
  },
} as const satisfies Prisma.PostSelect;

type PostWithRelations = Prisma.PostGetPayload<{
  include: typeof postInclude;
}>;

type PostListItemRow = Prisma.PostGetPayload<{
  select: typeof postListItemSelect;
}>;

function toDomainPostTranslation(
  translation: PostWithRelations['translations'][number],
): PostTranslation {
  return {
    title: translation.title,
    slug: translation.slug,
    description: translation.description,
    content: translation.content,
    headings: translation.headings as unknown as readonly PostHeading[],
  };
}

export function toDomainPost(post: PostWithRelations): Post {
  const translations = toLocalized(post.translations);

  return new Post({
    id: post.id,
    translations: {
      'pt-BR': toDomainPostTranslation(translations['pt-BR']),
      en: toDomainPostTranslation(translations.en),
    },
    status: post.status,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
    publishedAt: post.publishedAt,
    tags: post.tags.map(toDomainTag),
  });
}

export function toPublishedPostListItem(post: PostListItemRow): PublishedPostListItem {
  if (post.status !== 'PUBLISHED' || !post.publishedAt) {
    throw new Error('Expected a published post.');
  }

  const { 'pt-BR': ptBr, en } = toLocalized(post.translations);

  if (!ptBr.slug || !en.slug) {
    throw new Error('Expected slugs for all supported locales.');
  }

  return {
    id: post.id,
    translations: {
      'pt-BR': {
        title: ptBr.title.trim(),
        slug: ptBr.slug,
        description: ptBr.description.trim(),
      },
      en: {
        title: en.title.trim(),
        slug: en.slug,
        description: en.description.trim(),
      },
    },
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    tags: post.tags.map(toDomainTag),
  };
}

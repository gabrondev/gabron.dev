import { Post } from '@gabron/core';
import { toLocalized } from '../../database/prisma-locale.js';
import { Prisma } from '../../generated/prisma/client.js';
import { tagInclude, toDomainTag } from '../../tag/mapper/prisma-tag.mapper.js';

export const postInclude = {
  translations: true,
  tags: {
    include: tagInclude,
  },
} as const satisfies Prisma.PostInclude;

type PostWithRelations = Prisma.PostGetPayload<{ include: typeof postInclude }>;

export function toDomainPost(post: PostWithRelations): Post {
  return new Post({
    id: post.id,
    translations: toLocalized(post.translations),
    status: post.status,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
    publishedAt: post.publishedAt,
    tags: post.tags.map(toDomainTag),
  });
}

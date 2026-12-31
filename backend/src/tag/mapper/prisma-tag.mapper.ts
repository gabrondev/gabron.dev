import { Tag } from '@gabron/core';
import { Prisma } from '../../generated/prisma/client.js';
import { toLocalized } from '../../database/prisma-locale.js';

export const tagInclude = {
  translations: true,
} as const satisfies Prisma.TagInclude;

type TagWithTranslations = Prisma.TagGetPayload<{ include: typeof tagInclude }>;

export function toDomainTag(tag: TagWithTranslations): Tag {
  return new Tag({
    id: tag.id,
    translations: toLocalized(tag.translations),
  });
}

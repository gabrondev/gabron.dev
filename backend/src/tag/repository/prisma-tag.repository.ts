import { Inject, Injectable } from '@nestjs/common';

import type { Locale, TagRepository, PublicTagListItem, PublicTagDetails } from '@gabron/core';

import { PrismaService } from '../../database/prisma.service.js';
import { PRISMA_LOCALES } from '../../database/prisma-locale.js';

import { tagInclude, toDomainTag } from '../mapper/prisma-tag.mapper.js';

import {
  postListItemSelect,
  toPublishedPostListItem,
} from '../../post/mapper/prisma-post.mapper.js';

import type { Prisma } from '../../generated/prisma/client.js';

const publishedPostFilter = {
  status: 'PUBLISHED',
} as const satisfies Prisma.PostWhereInput;

@Injectable()
export class PrismaTagRepository implements TagRepository {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService,
  ) {}

  async findAllPublic(): Promise<PublicTagListItem[]> {
    const tags = await this.prisma.tag.findMany({
      where: {
        posts: {
          some: publishedPostFilter,
        },
      },
      include: {
        ...tagInclude,
        _count: {
          select: {
            posts: {
              where: publishedPostFilter,
            },
          },
        },
      },
    });

    return tags.map((tag) => ({
      tag: toDomainTag(tag),
      publishedPostCount: tag._count.posts,
    }));
  }

  async findPublicBySlug(slug: string, locale: Locale): Promise<PublicTagDetails | null> {
    const tag = await this.prisma.tag.findFirst({
      where: {
        translations: {
          some: {
            slug,
            locale: PRISMA_LOCALES[locale],
          },
        },
        posts: {
          some: publishedPostFilter,
        },
      },
      include: {
        ...tagInclude,
        posts: {
          where: publishedPostFilter,
          orderBy: {
            publishedAt: 'desc',
          },
          select: postListItemSelect,
        },
      },
    });

    if (!tag || tag.posts.length === 0) {
      return null;
    }

    return {
      tag: toDomainTag(tag),
      posts: tag.posts.map(toPublishedPostListItem),
    };
  }
}

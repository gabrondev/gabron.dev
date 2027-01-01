import { Inject, Injectable } from '@nestjs/common';
import type { Post, PostRepository, Locale, PublishedPostListItem } from '@gabron/core';
import { PrismaService } from '../../database/prisma.service.js';
import {
  postInclude,
  postListItemSelect,
  toDomainPost,
  toPublishedPostListItem,
} from '../mapper/prisma-post.mapper.js';
import { PRISMA_LOCALES } from '../../database/prisma-locale.js';

@Injectable()
export class PrismaPostRepository implements PostRepository {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService,
  ) {}

  async findAllPublished(): Promise<PublishedPostListItem[]> {
    const posts = await this.prisma.post.findMany({
      where: {
        status: 'PUBLISHED',
      },
      orderBy: {
        publishedAt: 'desc',
      },
      select: postListItemSelect,
    });

    return posts.map(toPublishedPostListItem);
  }

  async findPublishedBySlug(slug: string, locale: Locale): Promise<Post | null> {
    const post = await this.prisma.post.findFirst({
      where: {
        status: 'PUBLISHED',
        translations: {
          some: {
            slug,
            locale: PRISMA_LOCALES[locale],
          },
        },
      },
      include: postInclude,
    });

    return post ? toDomainPost(post) : null;
  }
}

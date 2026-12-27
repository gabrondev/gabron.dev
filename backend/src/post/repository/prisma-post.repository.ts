import { Inject, Injectable } from '@nestjs/common';
import { Post, Tag, type PostRepository, type Locale, type Localized } from '@gabron/core';

import { PrismaService } from '../../database/prisma.service.js';
import { Prisma } from '../../generated/prisma/client.js';
import type { Locale as PrismaLocale } from '../../generated/prisma/enums.js';

const PRISMA_LOCALES = {
  'pt-BR': 'PT_BR',
  en: 'EN',
} satisfies Record<Locale, PrismaLocale>;

const postInclude = {
  translations: true,
  tags: {
    include: {
      translations: true,
    },
  },
} as const satisfies Prisma.PostInclude;

type PostWithRelations = Prisma.PostGetPayload<{
  include: typeof postInclude;
}>;

@Injectable()
export class PrismaPostRepository implements PostRepository {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService,
  ) {}

  async findAllPublished(): Promise<Post[]> {
    const posts = await this.prisma.post.findMany({
      where: {
        status: 'PUBLISHED',
      },
      orderBy: {
        publishedAt: 'desc',
      },
      include: postInclude,
    });

    return posts.map((post) => this.toDomain(post));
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

    return post ? this.toDomain(post) : null;
  }

  private toDomain(post: PostWithRelations): Post {
    return new Post({
      id: post.id,
      translations: this.toLocalized(post.translations),
      status: post.status,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
      publishedAt: post.publishedAt,
      tags: post.tags.map(
        (tag) =>
          new Tag({
            id: tag.id,
            translations: this.toLocalized(tag.translations),
          }),
      ),
    });
  }

  private toLocalized<T extends { locale: PrismaLocale }>(
    translations: readonly T[],
  ): Localized<T> {
    const ptBr = translations.find((translation) => translation.locale === PRISMA_LOCALES['pt-BR']);
    const en = translations.find((translation) => translation.locale === PRISMA_LOCALES.en);

    if (!ptBr || !en) {
      throw new Error('Expected translations for all supported locales.');
    }

    return {
      'pt-BR': ptBr,
      en,
    };
  }
}

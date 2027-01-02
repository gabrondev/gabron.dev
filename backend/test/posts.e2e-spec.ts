import { type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';

import { AppModule } from '../src/app.module.js';
import { PrismaService } from '../src/database/prisma.service.js';
import type { Prisma } from '../src/generated/prisma/client.js';

const postInclude = {
  translations: true,
  tags: {
    include: {
      translations: true,
    },
  },
} as const;

const postListItemSelect = {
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
    include: {
      translations: true,
    },
  },
} as const;

type PostRow = Prisma.PostGetPayload<{
  include: typeof postInclude;
}>;

type PostListItemRow = Prisma.PostGetPayload<{
  select: typeof postListItemSelect;
}>;

const postId = '550e8400-e29b-41d4-a716-446655440001';
const tagId = '550e8400-e29b-41d4-a716-446655440000';

const ptBrHeadings: Prisma.JsonArray = [
  {
    id: 'section-introducao',
    text: 'Introdução',
    level: 2,
  },
];

const enHeadings: Prisma.JsonArray = [
  {
    id: 'section-introduction',
    text: 'Introduction',
    level: 2,
  },
];

const ptBrTranslation = {
  postId,
  locale: 'PT_BR',
  title: 'Introdução ao TypeScript',
  slug: 'introducao-ao-typescript',
  description: 'Aprendendo os fundamentos do TypeScript.',
  content: '## Introdução\n\nMeu primeiro artigo.',
  headings: ptBrHeadings,
} as const;

const enTranslation = {
  postId,
  locale: 'EN',
  title: 'Introduction to TypeScript',
  slug: 'introduction-to-typescript',
  description: 'Learning the fundamentals of TypeScript.',
  content: '## Introduction\n\nMy first article.',
  headings: enHeadings,
} as const;

const ptBrTagTranslation = {
  tagId,
  locale: 'PT_BR',
  name: 'Programação',
  slug: 'programacao',
} as const;

const enTagTranslation = {
  tagId,
  locale: 'EN',
  name: 'Programming',
  slug: 'programming',
} as const;

const post = {
  id: postId,
  status: 'PUBLISHED',
  createdAt: new Date('2026-12-24T10:00:00Z'),
  updatedAt: new Date('2026-12-24T11:00:00Z'),
  publishedAt: new Date('2026-12-24T11:00:00Z'),
  translations: [enTranslation, ptBrTranslation],
  tags: [
    {
      id: tagId,
      translations: [enTagTranslation, ptBrTagTranslation],
    },
  ],
} satisfies PostRow;

const postListItem = {
  id: post.id,
  status: post.status,
  publishedAt: post.publishedAt,
  updatedAt: post.updatedAt,
  translations: post.translations.map(({ locale, title, slug, description }) => ({
    locale,
    title,
    slug,
    description,
  })),
  tags: post.tags,
} satisfies PostListItemRow;

const scenarios = [
  {
    locale: 'pt-BR',
    prismaLocale: 'PT_BR',
    translation: ptBrTranslation,
    tag: ptBrTagTranslation,
  },
  {
    locale: 'en',
    prismaLocale: 'EN',
    translation: enTranslation,
    tag: enTagTranslation,
  },
] as const;

type Scenario = (typeof scenarios)[number];

function createExpectedPostListItem(scenario: Scenario) {
  return {
    id: post.id,
    locale: scenario.locale,
    title: scenario.translation.title,
    slug: scenario.translation.slug,
    description: scenario.translation.description,
    alternates: {
      'pt-BR': ptBrTranslation.slug,
      en: enTranslation.slug,
    },
    publishedAt: post.publishedAt.toISOString(),
    updatedAt: post.updatedAt.toISOString(),
    tags: [
      {
        id: tagId,
        name: scenario.tag.name,
        slug: scenario.tag.slug,
        alternates: {
          'pt-BR': ptBrTagTranslation.slug,
          en: enTagTranslation.slug,
        },
      },
    ],
  };
}

const prismaMock = {
  post: {
    findMany: vi.fn<(args: Prisma.PostFindManyArgs) => Promise<PostListItemRow[]>>(),

    findFirst: vi.fn<(args: Prisma.PostFindFirstArgs) => Promise<PostRow | null>>(),
  },
};

describe('Posts (HTTP)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile();

    app = moduleRef.createNestApplication();

    await app.init();
  });

  beforeEach(() => {
    prismaMock.post.findMany.mockReset().mockResolvedValue([]);
    prismaMock.post.findFirst.mockReset().mockResolvedValue(null);
  });

  afterAll(async () => {
    await app?.close();
  });

  describe.each(scenarios)('Locale: $locale', (scenario) => {
    describe('GET /posts', () => {
      it('should return localized published posts', async () => {
        prismaMock.post.findMany.mockResolvedValue([postListItem]);

        await request(app.getHttpServer())
          .get('/posts')
          .query({ locale: scenario.locale })
          .expect(200)
          .expect([createExpectedPostListItem(scenario)]);

        expect(prismaMock.post.findMany).toHaveBeenCalledExactlyOnceWith({
          where: {
            status: 'PUBLISHED',
          },
          orderBy: {
            publishedAt: 'desc',
          },
          select: postListItemSelect,
        });
      });

      it('should return an empty list when no published posts exist', async () => {
        await request(app.getHttpServer())
          .get('/posts')
          .query({ locale: scenario.locale })
          .expect(200)
          .expect([]);
      });
    });

    describe('GET /posts/:slug', () => {
      it('should return the complete localized post', async () => {
        prismaMock.post.findFirst.mockResolvedValue(post);

        await request(app.getHttpServer())
          .get(`/posts/${scenario.translation.slug}`)
          .query({ locale: scenario.locale })
          .expect(200)
          .expect({
            ...createExpectedPostListItem(scenario),
            content: scenario.translation.content,
            headings: scenario.translation.headings,
          });

        expect(prismaMock.post.findFirst).toHaveBeenCalledExactlyOnceWith({
          where: {
            status: 'PUBLISHED',
            translations: {
              some: {
                slug: scenario.translation.slug,
                locale: scenario.prismaLocale,
              },
            },
          },
          include: postInclude,
        });
      });

      it.each(['non-existent-post', 'draft-post'])(
        'should return 404 when no published post matches %s',
        async (slug) => {
          await request(app.getHttpServer())
            .get(`/posts/${slug}`)
            .query({ locale: scenario.locale })
            .expect(404);

          expect(prismaMock.post.findFirst).toHaveBeenCalledExactlyOnceWith({
            where: {
              status: 'PUBLISHED',
              translations: {
                some: {
                  slug,
                  locale: scenario.prismaLocale,
                },
              },
            },
            include: postInclude,
          });
        },
      );

      it('should not fall back to another locale', async () => {
        const slug = scenario.locale === 'pt-BR' ? enTranslation.slug : ptBrTranslation.slug;

        await request(app.getHttpServer())
          .get(`/posts/${slug}`)
          .query({ locale: scenario.locale })
          .expect(404);

        expect(prismaMock.post.findFirst).toHaveBeenCalledExactlyOnceWith({
          where: {
            status: 'PUBLISHED',
            translations: {
              some: {
                slug,
                locale: scenario.prismaLocale,
              },
            },
          },
          include: postInclude,
        });
      });

      it('should reject an invalid slug without querying the database', async () => {
        await request(app.getHttpServer())
          .get('/posts/invalid--slug')
          .query({ locale: scenario.locale })
          .expect(404);

        expect(prismaMock.post.findFirst).not.toHaveBeenCalled();
      });
    });
  });

  describe.each(['/posts', '/posts/introduction-to-typescript'])(
    'Locale validation: %s',
    (path) => {
      it('should reject a missing locale', async () => {
        await request(app.getHttpServer()).get(path).expect(400);

        expect(prismaMock.post.findMany).not.toHaveBeenCalled();
        expect(prismaMock.post.findFirst).not.toHaveBeenCalled();
      });

      it('should reject an unsupported locale', async () => {
        await request(app.getHttpServer()).get(path).query({ locale: 'es' }).expect(400);

        expect(prismaMock.post.findMany).not.toHaveBeenCalled();
        expect(prismaMock.post.findFirst).not.toHaveBeenCalled();
      });
    },
  );
});

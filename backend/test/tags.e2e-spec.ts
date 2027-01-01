import { type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';

import { AppModule } from '../src/app.module.js';
import { PrismaService } from '../src/database/prisma.service.js';
import type { Prisma } from '../src/generated/prisma/client.js';

const tagInclude = {
  translations: true,
} as const;

const postInclude = {
  translations: true,
  tags: {
    include: tagInclude,
  },
} as const;

type TagRow = Prisma.TagGetPayload<{
  include: typeof tagInclude;
}>;

type PostRow = Prisma.PostGetPayload<{
  include: typeof postInclude;
}>;

type TagSummaryRow = TagRow & {
  _count: {
    posts: number;
  };
};

type TagDetailsRow = TagRow & {
  posts: PostRow[];
};

const learningTagId = '550e8400-e29b-41d4-a716-446655440000';
const backendTagId = '550e8400-e29b-41d4-a716-446655440001';
const postId = '550e8400-e29b-41d4-a716-446655440002';

const learningTag = {
  id: learningTagId,
  translations: [
    {
      tagId: learningTagId,
      locale: 'PT_BR',
      name: 'Aprendizado',
      slug: 'aprendizado',
    },
    {
      tagId: learningTagId,
      locale: 'EN',
      name: 'Learning',
      slug: 'learning',
    },
  ],
} satisfies TagRow;

const backendTag = {
  id: backendTagId,
  translations: [
    {
      tagId: backendTagId,
      locale: 'PT_BR',
      name: 'Backend',
      slug: 'backend',
    },
    {
      tagId: backendTagId,
      locale: 'EN',
      name: 'Backend',
      slug: 'backend',
    },
  ],
} satisfies TagRow;

const ptBrTranslation = {
  postId,
  locale: 'PT_BR',
  title: 'Introdução ao TypeScript',
  slug: 'introducao-ao-typescript',
  description: 'Aprendendo os fundamentos do TypeScript.',
  content: '# Introdução\n\nMeu primeiro post.',
} as const;

const enTranslation = {
  postId,
  locale: 'EN',
  title: 'Introduction to TypeScript',
  slug: 'introduction-to-typescript',
  description: 'Learning the fundamentals of TypeScript.',
  content: '# Introduction\n\nMy first post.',
} as const;

const post = {
  id: postId,
  status: 'PUBLISHED',
  createdAt: new Date('2026-12-24T10:00:00Z'),
  updatedAt: new Date('2026-12-25T10:00:00Z'),
  publishedAt: new Date('2026-12-24T11:00:00Z'),
  translations: [ptBrTranslation, enTranslation],
  tags: [learningTag, backendTag],
} satisfies PostRow;

const learningTagSummary = {
  ...learningTag,
  _count: {
    posts: 1,
  },
} satisfies TagSummaryRow;

const backendTagSummary = {
  ...backendTag,
  _count: {
    posts: 3,
  },
} satisfies TagSummaryRow;

const learningTagDetails = {
  ...learningTag,
  posts: [post],
} satisfies TagDetailsRow;

const scenarios = [
  {
    locale: 'pt-BR',
    prismaLocale: 'PT_BR',
    slug: 'aprendizado',
    alternateSlug: 'learning',
    translation: ptBrTranslation,
    expectedOrder: [learningTagSummary, backendTagSummary],
  },
  {
    locale: 'en',
    prismaLocale: 'EN',
    slug: 'learning',
    alternateSlug: 'aprendizado',
    translation: enTranslation,
    expectedOrder: [backendTagSummary, learningTagSummary],
  },
] as const;

type Scenario = (typeof scenarios)[number];

function createExpectedTag(tag: TagRow, scenario: Scenario) {
  const ptBr = tag.translations.find((translation) => translation.locale === 'PT_BR');
  const en = tag.translations.find((translation) => translation.locale === 'EN');

  if (!ptBr || !en) {
    throw new Error('Expected translations for all supported locales.');
  }

  const translation = scenario.locale === 'pt-BR' ? ptBr : en;

  return {
    id: tag.id,
    name: translation.name,
    slug: translation.slug,
    alternates: {
      'pt-BR': ptBr.slug,
      en: en.slug,
    },
  };
}

function createExpectedTagSummary(tag: TagSummaryRow, scenario: Scenario) {
  return {
    ...createExpectedTag(tag, scenario),
    publishedPostCount: tag._count.posts,
  };
}

function createExpectedPostSummary(scenario: Scenario) {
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
    tags: [createExpectedTag(learningTag, scenario), createExpectedTag(backendTag, scenario)],
  };
}

function createExpectedDetailsQuery(slug: string, scenario: Scenario) {
  return {
    where: {
      translations: {
        some: {
          slug,
          locale: scenario.prismaLocale,
        },
      },
      posts: {
        some: {
          status: 'PUBLISHED',
        },
      },
    },
    include: {
      ...tagInclude,
      posts: {
        where: {
          status: 'PUBLISHED',
        },
        orderBy: {
          publishedAt: 'desc',
        },
        include: postInclude,
      },
    },
  };
}

const prismaMock = {
  tag: {
    findMany: vi.fn<(args: Prisma.TagFindManyArgs) => Promise<TagSummaryRow[]>>(),
    findFirst: vi.fn<(args: Prisma.TagFindFirstArgs) => Promise<TagDetailsRow | null>>(),
  },
};

describe('Tags (HTTP)', () => {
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
    prismaMock.tag.findMany.mockReset().mockResolvedValue([]);
    prismaMock.tag.findFirst.mockReset().mockResolvedValue(null);
  });

  afterAll(async () => {
    await app?.close();
  });

  describe.each(scenarios)('Locale: $locale', (scenario) => {
    describe('GET /tags', () => {
      it('should return localized public tags in alphabetical order', async () => {
        prismaMock.tag.findMany.mockResolvedValue([learningTagSummary, backendTagSummary]);

        await request(app.getHttpServer())
          .get('/tags')
          .query({ locale: scenario.locale })
          .expect(200)
          .expect(scenario.expectedOrder.map((tag) => createExpectedTagSummary(tag, scenario)));

        expect(prismaMock.tag.findMany).toHaveBeenCalledExactlyOnceWith({
          where: {
            posts: {
              some: {
                status: 'PUBLISHED',
              },
            },
          },
          include: {
            ...tagInclude,
            _count: {
              select: {
                posts: {
                  where: {
                    status: 'PUBLISHED',
                  },
                },
              },
            },
          },
        });
      });

      it('should return an empty list when no public tags exist', async () => {
        await request(app.getHttpServer())
          .get('/tags')
          .query({ locale: scenario.locale })
          .expect(200)
          .expect([]);
      });
    });

    describe('GET /tags/:slug', () => {
      it('should return the localized tag with published post summaries', async () => {
        prismaMock.tag.findFirst.mockResolvedValue(learningTagDetails);

        await request(app.getHttpServer())
          .get(`/tags/${scenario.slug}`)
          .query({ locale: scenario.locale })
          .expect(200)
          .expect({
            ...createExpectedTag(learningTag, scenario),
            posts: [createExpectedPostSummary(scenario)],
          });

        expect(prismaMock.tag.findFirst).toHaveBeenCalledExactlyOnceWith(
          createExpectedDetailsQuery(scenario.slug, scenario),
        );
      });

      it.each(['non-existent-tag', 'draft-only-tag', 'empty-tag'])(
        'should return 404 when no public tag matches %s',
        async (slug) => {
          await request(app.getHttpServer())
            .get(`/tags/${slug}`)
            .query({ locale: scenario.locale })
            .expect(404);

          expect(prismaMock.tag.findFirst).toHaveBeenCalledExactlyOnceWith(
            createExpectedDetailsQuery(slug, scenario),
          );
        },
      );

      it('should return 404 when the tag has no published posts', async () => {
        prismaMock.tag.findFirst.mockResolvedValue({
          ...learningTag,
          posts: [],
        });

        await request(app.getHttpServer())
          .get(`/tags/${scenario.slug}`)
          .query({ locale: scenario.locale })
          .expect(404);
      });

      it('should not fall back to another locale', async () => {
        await request(app.getHttpServer())
          .get(`/tags/${scenario.alternateSlug}`)
          .query({ locale: scenario.locale })
          .expect(404);

        expect(prismaMock.tag.findFirst).toHaveBeenCalledExactlyOnceWith(
          createExpectedDetailsQuery(scenario.alternateSlug, scenario),
        );
      });

      it('should reject an invalid slug without querying the database', async () => {
        await request(app.getHttpServer())
          .get('/tags/invalid--slug')
          .query({ locale: scenario.locale })
          .expect(404);

        expect(prismaMock.tag.findFirst).not.toHaveBeenCalled();
      });
    });
  });

  describe.each(['/tags', '/tags/learning'])('Locale validation: %s', (path) => {
    it('should reject a missing locale', async () => {
      await request(app.getHttpServer()).get(path).expect(400);

      expect(prismaMock.tag.findMany).not.toHaveBeenCalled();
      expect(prismaMock.tag.findFirst).not.toHaveBeenCalled();
    });

    it('should reject an unsupported locale', async () => {
      await request(app.getHttpServer()).get(path).query({ locale: 'es' }).expect(400);

      expect(prismaMock.tag.findMany).not.toHaveBeenCalled();
      expect(prismaMock.tag.findFirst).not.toHaveBeenCalled();
    });
  });
});

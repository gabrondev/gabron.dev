import { type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';

import { AppModule } from '../src/app.module.js';
import { PrismaService } from '../src/database/prisma.service.js';
import type { Prisma } from '../src/generated/prisma/client.js';

type PostRow = Prisma.PostGetPayload<{
  include: { tags: true };
}>;

const post = {
  id: '550e8400-e29b-41d4-a716-446655440001',
  title: 'Introdução ao TypeScript',
  slug: 'introducao-ao-typescript',
  description: 'Aprendendo os fundamentos do TypeScript.',
  content: '# Introdução\n\nMeu primeiro artigo.',
  status: 'PUBLISHED',
  createdAt: new Date('2026-12-24T10:00:00Z'),
  updatedAt: new Date('2026-12-24T11:00:00Z'),
  publishedAt: new Date('2026-12-24T11:00:00Z'),
  tags: [
    {
      id: '550e8400-e29b-41d4-a716-446655440000',
      name: 'TypeScript',
      slug: 'typescript',
    },
  ],
} satisfies PostRow;

const prismaMock = {
  post: {
    findMany: vi.fn<(args: Prisma.PostFindManyArgs) => Promise<PostRow[]>>(),

    findFirst: vi.fn<(args: Prisma.PostFindFirstArgs) => Promise<PostRow | null>>(),
  },
};

const expectedSummary = {
  id: post.id,
  title: post.title,
  slug: post.slug,
  description: post.description,
  publishedAt: post.publishedAt.toISOString(),
  updatedAt: post.updatedAt.toISOString(),
  tags: [
    {
      name: 'TypeScript',
      slug: 'typescript',
    },
  ],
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

  describe('GET /posts', () => {
    it('deve retornar os artigos publicados', async () => {
      prismaMock.post.findMany.mockResolvedValue([post]);

      await request(app.getHttpServer()).get('/posts').expect(200).expect([expectedSummary]);

      expect(prismaMock.post.findMany).toHaveBeenCalledWith({
        where: { status: 'PUBLISHED' },
        orderBy: { publishedAt: 'desc' },
        include: { tags: true },
      });
    });

    it('deve retornar uma lista vazia quando não houver artigos', async () => {
      await request(app.getHttpServer()).get('/posts').expect(200).expect([]);
    });
  });

  describe('GET /posts/:slug', () => {
    it('deve retornar o conteúdo completo do artigo', async () => {
      prismaMock.post.findFirst.mockResolvedValue(post);

      await request(app.getHttpServer())
        .get(`/posts/${post.slug}`)
        .expect(200)
        .expect({
          ...expectedSummary,
          content: post.content,
        });

      expect(prismaMock.post.findFirst).toHaveBeenCalledWith({
        where: {
          slug: post.slug,
          status: 'PUBLISHED',
        },
        include: { tags: true },
      });
    });

    it.each(['artigo-inexistente', 'artigo-rascunho'])(
      'deve retornar 404 quando não existir artigo publicado com o slug %s',
      async (slug) => {
        await request(app.getHttpServer()).get(`/posts/${slug}`).expect(404);

        expect(prismaMock.post.findFirst).toHaveBeenCalledWith({
          where: {
            slug,
            status: 'PUBLISHED',
          },
          include: { tags: true },
        });
      },
    );

    it('deve retornar 404 para um slug inválido sem consultar o banco', async () => {
      await request(app.getHttpServer()).get('/posts/slug--invalido').expect(404);

      expect(prismaMock.post.findFirst).not.toHaveBeenCalled();
    });
  });
});

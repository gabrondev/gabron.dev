import { Inject, Injectable } from '@nestjs/common';
import { Post, Tag, type PostRepository } from '@gabron/core';

import { PrismaService } from '../../database/prisma.service.js';
import { Prisma } from '../../generated/prisma/client.js';

type PostWithTags = Prisma.PostGetPayload<{
  include: {
    tags: true;
  };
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
      include: {
        tags: true,
      },
    });

    return posts.map((post) => this.toDomain(post));
  }

  async findPublishedBySlug(slug: string): Promise<Post | null> {
    const post = await this.prisma.post.findFirst({
      where: {
        slug,
        status: 'PUBLISHED',
      },
      include: {
        tags: true,
      },
    });

    return post ? this.toDomain(post) : null;
  }

  private toDomain(post: PostWithTags): Post {
    return new Post({
      id: post.id,
      title: post.title,
      slug: post.slug,
      description: post.description,
      content: post.content,
      status: post.status,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
      publishedAt: post.publishedAt,
      tags: post.tags.map(
        (tag) =>
          new Tag({
            id: tag.id,
            name: tag.name,
            slug: tag.slug,
          }),
      ),
    });
  }
}

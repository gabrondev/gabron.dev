import { Module } from '@nestjs/common';
import { GetPublishedPostBySlug, ListPublishedPosts, type PostRepository } from '@gabron/core';
import { DatabaseModule } from '../database/database.module.js';
import { PrismaPostRepository } from './repository/prisma-post.repository.js';
import { PostController } from './post.controller.js';

@Module({
  imports: [DatabaseModule],
  controllers: [PostController],
  providers: [
    PrismaPostRepository,
    {
      provide: ListPublishedPosts,
      inject: [PrismaPostRepository],
      useFactory: (repository: PostRepository) => new ListPublishedPosts(repository),
    },
    {
      provide: GetPublishedPostBySlug,
      inject: [PrismaPostRepository],
      useFactory: (repository: PostRepository) => new GetPublishedPostBySlug(repository),
    },
  ],
})
export class PostModule {}

import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module.js';
import { TagController } from './tag.controller.js';
import { PrismaTagRepository } from './repository/prisma-tag.repository.js';
import { GetPublicTagBySlug, ListPublicTags, TagRepository } from '@gabron/core';

@Module({
  imports: [DatabaseModule],
  controllers: [TagController],
  providers: [
    PrismaTagRepository,
    {
      provide: ListPublicTags,
      inject: [PrismaTagRepository],
      useFactory: (repository: TagRepository) => new ListPublicTags(repository),
    },
    {
      provide: GetPublicTagBySlug,
      inject: [PrismaTagRepository],
      useFactory: (repository: TagRepository) => new GetPublicTagBySlug(repository),
    },
  ],
})
export class TagModule {}

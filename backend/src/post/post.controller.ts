import { Controller, Get, Inject, NotFoundException, Param, Query } from '@nestjs/common';

import { GetPublishedPostBySlug, ListPublishedPosts } from '@gabron/core';

import type { PostListItemDto, PostDetailsDto } from './dto/post-response-dto.js';

import { toPostListItemDto, toPostDetailsDto } from './mapper/post-response.mapper.js';

import { parseLocale } from '../shared/http/parse-locale.js';

@Controller('posts')
export class PostController {
  constructor(
    @Inject(ListPublishedPosts)
    private readonly listPublishedPosts: ListPublishedPosts,

    @Inject(GetPublishedPostBySlug)
    private readonly getPublishedPostBySlug: GetPublishedPostBySlug,
  ) {}

  @Get()
  async findAll(@Query('locale') value: unknown): Promise<PostListItemDto[]> {
    const locale = parseLocale(value);

    const posts = await this.listPublishedPosts.execute();

    return posts.map((post) => toPostListItemDto(post, locale));
  }

  @Get(':slug')
  async findBySlug(
    @Param('slug') slug: string,
    @Query('locale') value: unknown,
  ): Promise<PostDetailsDto> {
    const locale = parseLocale(value);

    const post = await this.getPublishedPostBySlug.execute(slug, locale);

    if (!post) {
      throw new NotFoundException('Post not found.');
    }

    return toPostDetailsDto(post, locale);
  }
}

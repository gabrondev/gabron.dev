import { Controller, Get, Inject, NotFoundException, Param } from '@nestjs/common';
import { GetPublishedPostBySlug, ListPublishedPosts } from '@gabron/core';
import type { PostListItemDto, PostResponseDto } from './dto/post-response-dto.js';
import { toPostListItemDto, toPostResponseDto } from './mapper/post-response-mapper.js';

@Controller('posts')
export class PostController {
  constructor(
    @Inject(ListPublishedPosts)
    private readonly listPublishedPosts: ListPublishedPosts,

    @Inject(GetPublishedPostBySlug)
    private readonly getPublishedPostBySlug: GetPublishedPostBySlug,
  ) {}

  @Get()
  async findAll(): Promise<PostListItemDto[]> {
    const posts = await this.listPublishedPosts.execute();

    return posts.map(toPostListItemDto);
  }

  @Get(':slug')
  async findBySlug(@Param('slug') slug: string): Promise<PostResponseDto> {
    const post = await this.getPublishedPostBySlug.execute(slug);

    if (!post) {
      throw new NotFoundException('Post not found.');
    }

    return toPostResponseDto(post);
  }
}

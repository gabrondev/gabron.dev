import {
  BadRequestException,
  Controller,
  Get,
  Inject,
  NotFoundException,
  Param,
  Query,
} from '@nestjs/common';
import { GetPublishedPostBySlug, ListPublishedPosts, Locale, LOCALES } from '@gabron/core';
import type { PostListItemDto, PostResponseDto } from './dto/post-response-dto.js';
import { toPostListItemDto, toPostResponseDto } from './mapper/post-response.mapper.js';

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
    const locale = this.parseLocale(value);
    const posts = await this.listPublishedPosts.execute();

    return posts.map((post) => toPostListItemDto(post, locale));
  }

  @Get(':slug')
  async findBySlug(
    @Param('slug') slug: string,
    @Query('locale') value: unknown,
  ): Promise<PostResponseDto> {
    const locale = this.parseLocale(value);
    const post = await this.getPublishedPostBySlug.execute(slug, locale);

    if (!post) {
      throw new NotFoundException('Post not found.');
    }

    return toPostResponseDto(post, locale);
  }

  private parseLocale(value: unknown): Locale {
    const locale = LOCALES.find((locale) => locale === value);

    if (!locale) {
      throw new BadRequestException(
        `Invalid or missing locale. Supported locales: ${LOCALES.join(', ')}.`,
      );
    }

    return locale;
  }
}

import { Controller, Get, Inject, NotFoundException, Param, Query } from '@nestjs/common';

import { GetPublicTagBySlug, ListPublicTags } from '@gabron/core';

import type { PublicTagDetailsDto, PublicTagListItemDto } from './dto/public-tag-response-dto.js';

import {
  toPublicTagDetailsDto,
  toPublicTagListItemDto,
} from './mapper/public-tag-response.mapper.js';

import { parseLocale } from '../shared/http/parse-locale.js';

@Controller('tags')
export class TagController {
  constructor(
    @Inject(ListPublicTags)
    private readonly listPublicTags: ListPublicTags,

    @Inject(GetPublicTagBySlug)
    private readonly getPublicTagBySlug: GetPublicTagBySlug,
  ) {}

  @Get()
  async findAll(@Query('locale') value: unknown): Promise<PublicTagListItemDto[]> {
    const locale = parseLocale(value);

    const tags = await this.listPublicTags.execute(locale);

    return tags.map((tag) => toPublicTagListItemDto(tag, locale));
  }

  @Get(':slug')
  async findBySlug(
    @Param('slug') slug: string,
    @Query('locale') value: unknown,
  ): Promise<PublicTagDetailsDto> {
    const locale = parseLocale(value);

    const tag = await this.getPublicTagBySlug.execute(slug, locale);

    if (!tag) {
      throw new NotFoundException('Tag not found.');
    }

    return toPublicTagDetailsDto(tag, locale);
  }
}

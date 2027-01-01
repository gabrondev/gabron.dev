import { GetPublicTagBySlug, ListPublicTags } from '@gabron/core';
import { Controller, Get, Inject, NotFoundException, Param, Query } from '@nestjs/common';
import { PublicTagDetailsDto, PublicTagSummaryDto } from './dto/public-tag-response-dto.js';
import { parseLocale } from '../shared/http/parse-locale.js';
import {
  toPublicTagDetailsDto,
  toPublicTagSummaryDto,
} from '../post/mapper/public-tag-response.mapper.js';

@Controller('tags')
export class TagController {
  constructor(
    @Inject(ListPublicTags)
    private readonly listPublicTags: ListPublicTags,

    @Inject(GetPublicTagBySlug)
    private readonly getPublicTagBySlug: GetPublicTagBySlug,
  ) {}

  @Get()
  async findAll(@Query('locale') value: unknown): Promise<PublicTagSummaryDto[]> {
    const locale = parseLocale(value);

    const tags = await this.listPublicTags.execute(locale);

    return tags.map((tag) => toPublicTagSummaryDto(tag, locale));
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

import { Locale, PublicTagDetails, PublicTagSummary } from '@gabron/core';
import { PublicTagDetailsDto, PublicTagSummaryDto } from '../../tag/dto/public-tag-response-dto.js';
import { toTagResponseDto } from '../../tag/mapper/tag-response.mapper.js';
import { toPostListItemDto } from './post-response.mapper.js';

export function toPublicTagSummaryDto(
  summary: PublicTagSummary,
  locale: Locale,
): PublicTagSummaryDto {
  return {
    ...toTagResponseDto(summary.tag, locale),
    publishedPostCount: summary.publishedPostCount,
  };
}

export function toPublicTagDetailsDto(
  details: PublicTagDetails,
  locale: Locale,
): PublicTagDetailsDto {
  return {
    ...toTagResponseDto(details.tag, locale),
    posts: details.posts.map((post) => toPostListItemDto(post, locale)),
  };
}

import type { Locale, PublicTagDetails, PublicTagListItem } from '@gabron/core';

import type { PublicTagDetailsDto, PublicTagListItemDto } from '../dto/public-tag-response-dto.js';

import { toTagReferenceDto } from './tag-response.mapper.js';
import { toPostListItemDto } from '../../post/mapper/post-response.mapper.js';

export function toPublicTagListItemDto(
  item: PublicTagListItem,
  locale: Locale,
): PublicTagListItemDto {
  return {
    ...toTagReferenceDto(item.tag, locale),
    publishedPostCount: item.publishedPostCount,
  };
}

export function toPublicTagDetailsDto(
  details: PublicTagDetails,
  locale: Locale,
): PublicTagDetailsDto {
  return {
    ...toTagReferenceDto(details.tag, locale),
    posts: details.posts.map((post) => toPostListItemDto(post, locale)),
  };
}

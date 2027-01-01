import type { PostListItemDto } from '../../post/dto/post-response-dto.js';
import type { TagReferenceDto } from './tag-response-dto.js';

export interface PublicTagListItemDto extends TagReferenceDto {
  publishedPostCount: number;
}

export interface PublicTagDetailsDto extends TagReferenceDto {
  posts: PostListItemDto[];
}

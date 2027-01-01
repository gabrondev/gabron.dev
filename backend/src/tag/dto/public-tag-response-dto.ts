import { PostListItemDto } from '../../post/dto/post-response-dto.js';
import { TagResponseDto } from './tag-response-dto.js';

export interface PublicTagSummaryDto extends TagResponseDto {
  publishedPostCount: number;
}

export interface PublicTagDetailsDto extends TagResponseDto {
  posts: PostListItemDto[];
}

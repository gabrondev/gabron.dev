import type { Post } from '@gabron/core';
import type { PostListItemDto, PostResponseDto } from '../dto/post-response-dto.js';

export function toPostListItemDto(post: Post): PostListItemDto {
  if (post.status !== 'PUBLISHED' || !post.publishedAt) {
    throw new Error('Expected a published post.');
  }

  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    description: post.description,
    publishedAt: post.publishedAt.toISOString(),
    updatedAt: post.updatedAt.toISOString(),
    tags: post.tags.map((tag) => ({
      name: tag.name,
      slug: tag.slug,
    })),
  };
}

export function toPostResponseDto(post: Post): PostResponseDto {
  return {
    ...toPostListItemDto(post),
    content: post.content,
  };
}

export interface PostListItemDto {
  id: string;
  title: string;
  slug: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  tags: {
    name: string;
    slug: string;
  }[];
}

export interface PostResponseDto extends PostListItemDto {
  content: string;
}

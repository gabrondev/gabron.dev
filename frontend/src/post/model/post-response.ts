export interface TagResponse {
  name: string;
  slug: string;
}

export interface PostListItemResponse {
  id: string;
  title: string;
  slug: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  tags: TagResponse[];
}

export interface PostResponse extends PostListItemResponse {
  content: string;
}

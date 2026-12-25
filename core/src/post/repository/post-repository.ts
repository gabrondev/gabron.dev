import type { Post } from '../model/post.ts';

export interface PostRepository {
  findAllPublished(): Promise<Post[]>;
  findPublishedBySlug(slug: string): Promise<Post | null>;
}

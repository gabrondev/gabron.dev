import type { Post } from '../model/post.ts';
import type { PostRepository } from '../repository/post-repository.ts';
import { isValidSlug } from '../../shared/slug.ts';

export class GetPublishedPostBySlug {
  constructor(private readonly repository: PostRepository) {}

  async execute(slug: string): Promise<Post | null> {
    if (!isValidSlug(slug)) {
      return null;
    }

    return this.repository.findPublishedBySlug(slug);
  }
}

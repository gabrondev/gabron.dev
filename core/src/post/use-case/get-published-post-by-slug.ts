import type { Post } from '../model/post.ts';
import type { PostRepository } from '../repository/post-repository.ts';
import { isValidSlug } from '../../shared/slug.ts';
import { Locale } from '../../shared/locale.ts';

export class GetPublishedPostBySlug {
  constructor(private readonly repository: PostRepository) {}

  async execute(slug: string, locale: Locale): Promise<Post | null> {
    if (!isValidSlug(slug)) {
      return null;
    }

    return this.repository.findPublishedBySlug(slug, locale);
  }
}

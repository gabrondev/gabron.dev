import type { Locale } from '../../shared/locale.ts';
import type { Post } from '../model/post.ts';

export interface PostRepository {
  findAllPublished(): Promise<Post[]>;
  findPublishedBySlug(slug: string, locale: Locale): Promise<Post | null>;
}

import type { Locale } from '../../shared/locale.ts';
import type { Post } from '../model/post.ts';
import { PublishedPostListItem } from '../model/published-post-list-item.ts';

export interface PostRepository {
  findAllPublished(): Promise<PublishedPostListItem[]>;

  findPublishedBySlug(slug: string, locale: Locale): Promise<Post | null>;
}

import type { Tag } from './tag.ts';
import { PublishedPostListItem } from '../../post/model/published-post-list-item.ts';

export interface PublicTagListItem {
  readonly tag: Tag;
  readonly publishedPostCount: number;
}

export interface PublicTagDetails {
  readonly tag: Tag;
  readonly posts: readonly PublishedPostListItem[];
}

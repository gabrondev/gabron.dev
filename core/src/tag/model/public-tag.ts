import type { Tag } from './tag.ts';
import type { Post } from '../../post/model/post.ts';

export interface PublicTagSummary {
  readonly tag: Tag;
  readonly publishedPostCount: number;
}

export interface PublicTagDetails {
  readonly tag: Tag;
  readonly posts: readonly Post[];
}

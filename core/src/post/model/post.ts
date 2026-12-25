import type { Tag } from '../../tag/model/tag.ts';
import type { PostStatus } from './post-status.ts';
import { isValidSlug } from '../../shared/slug.ts';

export interface PostProps {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  status: PostStatus;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date | null;
  tags: readonly Tag[];
}

export class Post {
  readonly id: string;
  readonly title: string;
  readonly slug: string;
  readonly description: string;
  readonly content: string;
  readonly status: PostStatus;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly publishedAt: Date | null;
  readonly tags: readonly Tag[];

  constructor(props: PostProps) {
    if (!props.id.trim()) {
      throw new Error('Post ID is required.');
    }

    if (!isValidSlug(props.slug)) {
      throw new Error('Invalid post slug.');
    }

    if (props.status === 'PUBLISHED') {
      if (!props.title.trim()) {
        throw new Error('Published post requires a title.');
      }

      if (!props.description.trim()) {
        throw new Error('Published post requires a description');
      }

      if (!props.content.trim()) {
        throw new Error('Published post requires content.');
      }

      if (!props.publishedAt) {
        throw new Error('Published post requires a publication date.');
      }
    }

    this.id = props.id;
    this.title = props.title.trim();
    this.slug = props.slug;
    this.description = props.description.trim();
    this.content = props.content;
    this.status = props.status;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
    this.publishedAt = props.publishedAt;
    this.tags = [...props.tags];
  }
}

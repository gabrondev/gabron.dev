import { PublishedPostListItem } from '../model/published-post-list-item.ts';
import type { PostRepository } from '../repository/post-repository.ts';

export class ListPublishedPosts {
  constructor(private readonly repository: PostRepository) {}

  async execute(): Promise<PublishedPostListItem[]> {
    return this.repository.findAllPublished();
  }
}

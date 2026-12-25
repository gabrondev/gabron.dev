import type { Post } from '../model/post.ts';
import type { PostRepository } from '../repository/post-repository.ts';

export class ListPublishedPosts {
  constructor(private readonly repository: PostRepository) {}

  async execute(): Promise<Post[]> {
    return this.repository.findAllPublished();
  }
}

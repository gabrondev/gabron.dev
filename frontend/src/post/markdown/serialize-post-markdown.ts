import type { PostDetailsResponse } from '../model/post-response';

export default function serializePostMarkdown(
  post: PostDetailsResponse,
  canonicalUrl: string,
): string {
  return [
    '---',
    `title: ${JSON.stringify(post.title)}`,
    `description: ${JSON.stringify(post.description)}`,
    'author: "Gabriel Almeida"',
    `locale: ${JSON.stringify(post.locale)}`,
    `publishedAt: ${JSON.stringify(post.publishedAt)}`,
    `updatedAt: ${JSON.stringify(post.updatedAt)}`,
    `canonical: ${JSON.stringify(canonicalUrl)}`,
    `tags: ${JSON.stringify(post.tags.map((tag) => tag.name))}`,
    '---',
    '',
    post.content,
  ].join('\n');
}

import 'server-only';

import type { PostListItemResponse, PostResponse } from '../model/post-response';

function getApiUrl(): string {
  const apiUrl = process.env.API_URL;

  if (!apiUrl) {
    throw new Error('API_URL is not defined.');
  }

  return apiUrl.replace(/\/+$/, '');
}

export async function getPublishedPosts(): Promise<PostListItemResponse[]> {
  const response = await fetch(`${getApiUrl()}/posts`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch posts: ${response.status}`);
  }

  return response.json();
}

export async function getPublishedPostBySlug(slug: string): Promise<PostResponse | null> {
  const response = await fetch(`${getApiUrl()}/posts/${encodeURIComponent(slug)}`, {
    cache: 'no-store',
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch post: ${response.status}`);
  }

  return response.json();
}

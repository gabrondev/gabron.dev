import 'server-only';

import type { Locale } from '@/i18n/locale';
import type { PostListItemResponse, PostDetailsResponse } from '../model/post-response';

function getApiUrl(): string {
  const apiUrl = process.env.API_URL;

  if (!apiUrl) {
    throw new Error('API_URL is not defined.');
  }

  return apiUrl.replace(/\/+$/, '');
}

export async function getPublishedPosts(locale: Locale): Promise<PostListItemResponse[]> {
  const url = new URL(`${getApiUrl()}/posts`);
  url.searchParams.set('locale', locale);

  const response = await fetch(url, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch posts: ${response.status}`);
  }

  return response.json();
}

export async function getPublishedPostBySlug(
  slug: string,
  locale: Locale,
): Promise<PostDetailsResponse | null> {
  const url = new URL(`${getApiUrl()}/posts/${encodeURIComponent(slug)}`);
  url.searchParams.set('locale', locale);

  const response = await fetch(url, {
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

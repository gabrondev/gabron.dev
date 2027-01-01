import 'server-only';

import type { Locale } from '@/i18n/locale';
import { getApiUrl } from '@/shared/api/get-api-url';

import type { PublicTagListItemResponse, PublicTagDetailsResponse } from '../model/tag-response';

export async function getPublicTags(locale: Locale): Promise<PublicTagListItemResponse[]> {
  const url = new URL(`${getApiUrl()}/tags`);
  url.searchParams.set('locale', locale);

  const response = await fetch(url, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch tags: ${response.status}`);
  }

  return response.json();
}

export async function getPublicTagBySlug(
  slug: string,
  locale: Locale,
): Promise<PublicTagDetailsResponse | null> {
  const url = new URL(`${getApiUrl()}/tags/${encodeURIComponent(slug)}`);
  url.searchParams.set('locale', locale);

  const response = await fetch(url, {
    cache: 'no-store',
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch tag: ${response.status}`);
  }

  return response.json();
}

import { hasLocale } from 'next-intl';

import { LOCALES } from '@/i18n/locale';
import { getPathname } from '@/i18n/navigation';
import { getPublishedPostBySlug } from '@/post/api/posts';
import serializePostMarkdown from '@/post/markdown/serialize-post-markdown';

export async function GET(
  _request: Request,
  {
    params,
  }: {
    params: Promise<{
      locale: string;
      slug: string;
    }>;
  },
) {
  const { locale, slug } = await params;

  if (!hasLocale(LOCALES, locale)) {
    return new Response(null, { status: 404 });
  }

  const post = await getPublishedPostBySlug(slug, locale);

  if (!post) {
    return new Response(null, { status: 404 });
  }

  const pathname = getPathname({
    locale,
    href: {
      pathname: '/posts/[slug]',
      params: { slug: post.slug },
    },
  });

  const canonicalUrl = new URL(pathname, 'https://gabron.dev').toString();

  const markdown = serializePostMarkdown(post, canonicalUrl);

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Content-Disposition': `attachment; filename="${post.slug}.md"`,
      'Content-Language': locale,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

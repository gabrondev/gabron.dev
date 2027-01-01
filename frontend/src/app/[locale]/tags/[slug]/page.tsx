import { getLocale, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { getPathname, Link } from '@/i18n/navigation';

import { getPublicTagBySlug } from '@/tag/api/tags';
import ChronologicalPostList from '@/post/components/chronological-post-list';

import BlogShell from '@/components/blog-shell';

export default async function TagPage({ params }: PageProps<'/[locale]/tags/[slug]'>) {
  const { slug } = await params;

  const locale = await getLocale();
  const t = await getTranslations('Tag');

  const tag = await getPublicTagBySlug(slug, locale);

  if (!tag) {
    notFound();
  }

  return (
    <BlogShell
      currentLocale={locale}
      hrefs={{
        'pt-BR': getPathname({
          locale: 'pt-BR',
          href: {
            pathname: '/tags/[slug]',
            params: {
              slug: tag.alternates['pt-BR'],
            },
          },
        }),
        en: getPathname({
          locale: 'en',
          href: {
            pathname: '/tags/[slug]',
            params: {
              slug: tag.alternates.en,
            },
          },
        }),
      }}
    >
      <Link href="/tags" className="mb-8 inline-block text-sm hover:underline">
        {t('back')}
      </Link>

      <h1 className="mb-12 text-3xl font-bold tracking-tight">{tag.name}</h1>

      <ChronologicalPostList posts={tag.posts} />
    </BlogShell>
  );
}

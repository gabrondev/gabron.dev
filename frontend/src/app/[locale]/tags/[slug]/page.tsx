import { getLocale, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getPathname } from '@/i18n/navigation';
import { getPublicTagBySlug } from '@/tag/api/tags';
import ChronologicalPostList from '@/post/components/chronological-post-list';
import BlogShell from '@/components/blog-shell';
import BackLink from '@/shared/components/back-link';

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
      currentPage="/tags/[slug]"
      currentLocale={locale}
      hrefs={{
        'pt-BR': getPathname({
          locale: 'pt-BR',
          href: {
            pathname: '/tags/[slug]',
            params: { slug: tag.alternates['pt-BR'] },
          },
        }),
        en: getPathname({
          locale: 'en',
          href: {
            pathname: '/tags/[slug]',
            params: { slug: tag.alternates.en },
          },
        }),
      }}
    >
      <BackLink href="/tags" label={t('back')} className="mb-8" />

      <h1 className="mb-12 text-3xl font-bold tracking-tight">{tag.name}</h1>

      <ChronologicalPostList posts={tag.posts} />
    </BlogShell>
  );
}

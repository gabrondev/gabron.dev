import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname, Link } from '@/i18n/navigation';

import { getPublicTags } from '@/tag/api/tags';

import BlogShell from '@/components/blog-shell';

export default async function TagsPage() {
  const locale = await getLocale();
  const t = await getTranslations('Tags');

  const tags = await getPublicTags(locale);

  return (
    <BlogShell
      currentPage="/tags"
      currentLocale={locale}
      hrefs={{
        'pt-BR': getPathname({
          locale: 'pt-BR',
          href: '/tags',
        }),
        en: getPathname({
          locale: 'en',
          href: '/tags',
        }),
      }}
    >
      <h1 className="mb-12 text-3xl font-bold tracking-tight">{t('title')}</h1>

      {tags.length === 0 ? (
        <p className="text-muted-foreground">{t('empty')}</p>
      ) : (
        <ul className="divide-y divide-border">
          {tags.map((tag) => (
            <li key={tag.id}>
              <Link
                href={{
                  pathname: '/tags/[slug]',
                  params: { slug: tag.slug },
                }}
                className="group flex items-baseline justify-between gap-4 py-4"
              >
                <span className="min-w-0 wrap-break-word font-medium group-hover:underline group-focus-visible:underline">
                  {tag.name}
                </span>

                <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                  {t('postCount', {
                    count: tag.publishedPostCount,
                  })}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </BlogShell>
  );
}

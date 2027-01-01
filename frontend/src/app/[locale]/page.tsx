import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';

import { getPublishedPosts } from '@/post/api/posts';
import ChronologicalPostList from '@/post/components/chronological-post-list';

import BlogShell from '@/components/blog-shell';

export default async function Home() {
  const locale = await getLocale();
  const t = await getTranslations('Home');

  const posts = await getPublishedPosts(locale);

  return (
    <BlogShell
      currentPage="/"
      currentLocale={locale}
      hrefs={{
        'pt-BR': getPathname({
          locale: 'pt-BR',
          href: '/',
        }),
        en: getPathname({
          locale: 'en',
          href: '/',
        }),
      }}
    >
      <h1 className="mb-12 text-3xl font-bold tracking-tight">Posts</h1>

      {posts.length === 0 ? (
        <p className="text-muted-foreground">{t('empty')}</p>
      ) : (
        <ChronologicalPostList posts={posts} />
      )}
    </BlogShell>
  );
}

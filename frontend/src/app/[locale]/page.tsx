import { getFormatter, getLocale, getTranslations } from 'next-intl/server';

import { getPathname, Link } from '@/i18n/navigation';
import { getPublishedPosts } from '@/post/api/posts';
import LanguageSwitcher from '@/i18n/language-switcher';

export default async function Home() {
  const locale = await getLocale();
  const t = await getTranslations('Home');
  const format = await getFormatter();

  const posts = await getPublishedPosts(locale);

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <header className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Gabron.dev</h1>

        <LanguageSwitcher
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
        />
      </header>

      {posts.length === 0 && <p>{t('empty')}</p>}

      <ul className="space-y-8">
        {posts.map((post) => (
          <li key={post.id}>
            <article>
              <time dateTime={post.publishedAt} className="text-sm opacity-60">
                {format.dateTime(new Date(post.publishedAt), {
                  year: 'numeric',
                  month: 'numeric',
                  day: 'numeric',
                })}
              </time>

              <h2 className="text-xl font-semibold">
                <Link
                  href={{
                    pathname: '/posts/[slug]',
                    params: { slug: post.slug },
                  }}
                  className="hover:underline"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="mt-2">{post.description}</p>

              <ul className="mt-3 flex flex-wrap gap-3 text-sm">
                {post.tags.map((tag) => (
                  <li key={tag.id}>#{tag.name}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </main>
  );
}

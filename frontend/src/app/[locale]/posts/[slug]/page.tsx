import { getFormatter, getLocale, getTranslations } from 'next-intl/server';

import { notFound } from 'next/navigation';

import { getPathname, Link } from '@/i18n/navigation';
import { getPublishedPostBySlug } from '@/post/api/posts';
import LanguageSwitcher from '@/i18n/language-switcher';

export default async function PostPage({ params }: PageProps<'/[locale]/posts/[slug]'>) {
  const { slug } = await params;

  const locale = await getLocale();
  const t = await getTranslations('Post');
  const format = await getFormatter();

  const post = await getPublishedPostBySlug(slug, locale);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <nav className="flex items-center justify-between">
        <Link href="/" className="text-sm hover:underline">
          {t('back')}
        </Link>

        <LanguageSwitcher
          currentLocale={locale}
          hrefs={{
            'pt-BR': getPathname({
              locale: 'pt-BR',
              href: {
                pathname: '/posts/[slug]',
                params: {
                  slug: post.alternates['pt-BR'],
                },
              },
            }),
            en: getPathname({
              locale: 'en',
              href: {
                pathname: '/posts/[slug]',
                params: {
                  slug: post.alternates.en,
                },
              },
            }),
          }}
        />
      </nav>

      <article className="mt-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">{post.title}</h1>

          <p className="mt-3">{post.description}</p>

          <time dateTime={post.publishedAt} className="mt-4 block text-sm opacity-60">
            {format.dateTime(new Date(post.publishedAt), {
              year: 'numeric',
              month: 'numeric',
              day: 'numeric',
            })}
          </time>

          <ul className="mt-3 flex flex-wrap gap-3 text-sm">
            {post.tags.map((tag) => (
              <li key={tag.id}>#{tag.name}</li>
            ))}
          </ul>
        </header>

        <pre className="whitespace-pre-wrap wrap-break-word">{post.content}</pre>
      </article>
    </main>
  );
}

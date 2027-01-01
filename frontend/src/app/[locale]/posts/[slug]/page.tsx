import { getFormatter, getLocale, getTranslations } from 'next-intl/server';

import { notFound } from 'next/navigation';

import { getPathname, Link } from '@/i18n/navigation';
import { getPublishedPostBySlug } from '@/post/api/posts';
import BlogShell from '@/components/blog-shell';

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
    <BlogShell
      currentPage="/posts/[slug]"
      currentLocale={locale}
      hrefs={{
        'pt-BR': getPathname({
          locale: 'pt-BR',
          href: {
            pathname: '/posts/[slug]',
            params: { slug: post.alternates['pt-BR'] },
          },
        }),
        en: getPathname({
          locale: 'en',
          href: {
            pathname: '/posts/[slug]',
            params: { slug: post.alternates.en },
          },
        }),
      }}
    >
      <Link href={'/'} className="text-sm hover:underline">
        {t('back')}
      </Link>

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

          {post.tags.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-3 text-sm">
              {post.tags.map((tag) => (
                <li key={tag.id}>
                  <Link
                    href={{
                      pathname: '/tags/[slug]',
                      params: { slug: tag.slug },
                    }}
                    className="hover:underline focus-visible:underline"
                  >
                    #{tag.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </header>

        <pre className="whitespace-pre-wrap wrap-break-word">{post.content}</pre>
      </article>
    </BlogShell>
  );
}

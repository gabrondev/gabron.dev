import { IconArrowLeft } from '@tabler/icons-react';

import { getFormatter, getLocale, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { getPathname, Link } from '@/i18n/navigation';
import { getPublishedPostBySlug } from '@/post/api/posts';
import PostTagList from '@/post/components/post-tag-list';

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

  const publishedAt = new Date(post.publishedAt);
  const updatedAt = new Date(post.updatedAt);

  const hasBeenUpdated = updatedAt.getTime() > publishedAt.getTime();

  const dateFormat = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  } as const;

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
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground hover:underline focus-visible:underline"
      >
        <IconArrowLeft size={16} stroke={1.75} aria-hidden="true" />
        {t('back')}
      </Link>

      <article className="mt-8">
        <header className="mb-8 border-b border-border pb-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{post.title}</h1>

          <p className="mt-4 leading-relaxed text-muted-foreground">{post.description}</p>

          <div className="mt-6 space-y-1 text-sm text-muted-foreground">
            <p>
              {t('publishedAt')}{' '}
              <time dateTime={post.publishedAt}>{format.dateTime(publishedAt, dateFormat)}</time>
            </p>

            {hasBeenUpdated && (
              <p>
                {t('updatedAt')}{' '}
                <time dateTime={post.updatedAt}>{format.dateTime(updatedAt, dateFormat)}</time>
              </p>
            )}
          </div>

          <PostTagList tags={post.tags} className="mt-4" />
        </header>

        <pre className="whitespace-pre-wrap wrap-break-word">{post.content}</pre>
      </article>
    </BlogShell>
  );
}

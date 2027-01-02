import { getFormatter, getLocale, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getPathname } from '@/i18n/navigation';
import { getPublishedPostBySlug } from '@/post/api/posts';
import PostTagList from '@/post/components/post-tag-list';
import BlogShell from '@/components/blog-shell';
import BackLink from '@/shared/components/back-link';
import PostContent from '@/post/components/post-content';
import PostTableOfContents from '@/post/components/post-table-of-contents';
import { PostImageSource } from '@/post/model/post-image';
import PostMarkdownDownload from '@/post/components/post-markdown-download';
import PostMarkdownCopy from '@/post/components/post-markdown-copy';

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

  const markdownHref = getPathname({
    locale,
    href: {
      pathname: '/posts/[slug]/markdown',
      params: { slug: post.slug },
    },
  });

  const mockImages: readonly PostImageSource[] = [
    {
      src: '/images/markdown-landscape.jpg',
      width: 1200,
      height: 800,
    },
    {
      src: '/images/markdown-portrait.jpg',
      width: 800,
      height: 1200,
    },
  ];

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
      <BackLink href="/" label={t('back')} />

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

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <PostMarkdownDownload href={markdownHref} />
            <PostMarkdownCopy href={markdownHref} />
          </div>
        </header>

        <div className="relative">
          <PostTableOfContents headings={post.headings} />

          <PostContent content={post.content} headings={post.headings} images={mockImages} />
        </div>
      </article>
    </BlogShell>
  );
}

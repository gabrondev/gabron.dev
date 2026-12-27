import Link from 'next/link';
import { notFound } from 'next/navigation';

import { getPublishedPostBySlug } from '@/post/api/posts';
import { DEFAULT_LOCALE } from '@/i18n/locale';

interface PostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;

  const post = await getPublishedPostBySlug(slug, DEFAULT_LOCALE);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <Link href="/" className="text-sm hover:underline">
        Voltar aos artigos
      </Link>

      <article className="mt-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">{post.title}</h1>

          <p className="mt-3">{post.description}</p>

          <time dateTime={post.publishedAt} className="mt-4 block text-sm opacity-60">
            {new Date(post.publishedAt).toLocaleDateString('pt-BR', {
              timeZone: 'America/Sao_Paulo',
            })}
          </time>

          <ul className="mt-3 flex flex-wrap gap-3 text-sm">
            {post.tags.map((tag) => (
              <li key={tag.slug}>#{tag.name}</li>
            ))}
          </ul>
        </header>

        <pre className="whitespace-pre-wrap wrap-break-word">{post.content}</pre>
      </article>
    </main>
  );
}

import { DEFAULT_LOCALE } from '@/i18n/locale';
import Link from 'next/link';

import { getPublishedPosts } from '@/post/api/posts';

export default async function Home() {
  const posts = await getPublishedPosts(DEFAULT_LOCALE);

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-8 text-3xl font-bold">Gabron.dev</h1>

      {posts.length === 0 && <p>Nenhum artigo publicado.</p>}

      <ul className="space-y-8">
        {posts.map((post) => (
          <li key={post.id}>
            <article>
              <time dateTime={post.publishedAt} className="text-sm opacity-60">
                {new Date(post.publishedAt).toLocaleDateString('pt-BR', {
                  timeZone: 'America/Sao_Paulo',
                })}
              </time>

              <h2 className="text-xl font-semibold">
                <Link href={`/artigos/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h2>

              <p className="mt-2">{post.description}</p>

              <ul className="mt-3 flex flex-wrap gap-3 text-sm">
                {post.tags.map((tag) => (
                  <li key={tag.slug}>#{tag.name}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </main>
  );
}

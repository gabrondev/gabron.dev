import { getFormatter } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

import type { PostListItemResponse } from '../model/post-response';

interface ChronologicalPostListProps {
  posts: readonly PostListItemResponse[];
}

export default async function ChronologicalPostList({ posts }: ChronologicalPostListProps) {
  const format = await getFormatter();

  const years = new Map<string, Map<string, PostListItemResponse[]>>();

  for (const post of posts) {
    const date = new Date(post.publishedAt);

    const year = format.dateTime(date, {
      year: 'numeric',
    });

    const month = format.dateTime(date, {
      month: 'long',
    });

    const months = years.get(year) ?? new Map<string, PostListItemResponse[]>();

    const monthPosts = months.get(month) ?? [];

    monthPosts.push(post);

    months.set(month, monthPosts);
    years.set(year, months);
  }

  return (
    <div className="space-y-12">
      {Array.from(years).map(([year, months]) => (
        <section key={year}>
          <h2 className="mb-6 text-2xl font-semibold">{year}</h2>

          <div className="space-y-8">
            {Array.from(months).map(([month, monthPosts]) => (
              <section key={month}>
                <h3 className="mb-2 font-medium capitalize">{month}</h3>

                <ul className="divide-y divide-border">
                  {monthPosts.map((post) => (
                    <li key={post.id}>
                      <article className="flex items-start gap-4 py-4">
                        <time
                          dateTime={post.publishedAt}
                          className="w-20 shrink-0 pt-0.5 text-sm text-muted-foreground"
                        >
                          {format.dateTime(new Date(post.publishedAt), {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </time>

                        <div className="min-w-0 flex-1">
                          <h4 className="font-medium">
                            <Link
                              href={{
                                pathname: '/posts/[slug]',
                                params: { slug: post.slug },
                              }}
                              className="hover:underline"
                            >
                              {post.title}
                            </Link>
                          </h4>

                          {post.tags.length > 0 && (
                            <ul className="mt-1 flex flex-wrap gap-x-2 gap-y-1 text-sm text-muted-foreground">
                              {post.tags.map((tag, index) => (
                                <li key={tag.id} className="flex items-center gap-2">
                                  {index > 0 && <span aria-hidden="true">·</span>}

                                  <Link
                                    href={{
                                      pathname: '/tags/[slug]',
                                      params: { slug: tag.slug },
                                    }}
                                    className="hover:underline focus-visible:underline"
                                  >
                                    {tag.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </article>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

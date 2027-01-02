import { useTranslations } from 'next-intl';

import type { PostHeadingResponse } from '../model/post-response';

interface PostTableOfContentsProps {
  headings: readonly PostHeadingResponse[];
}

export default function PostTableOfContents({ headings }: PostTableOfContentsProps) {
  const t = useTranslations('Post');

  const sections = headings.filter((heading) => heading.level === 2 || heading.level === 3);

  if (sections.length < 2) {
    return null;
  }

  const links = (
    <nav aria-label={t('tableOfContents')}>
      <ul className="space-y-1">
        {sections.map((heading) => (
          <li key={heading.id} className={heading.level === 3 ? 'pl-3' : undefined}>
            <a
              href={`#${heading.id}`}
              className="
                block rounded-sm px-1 py-1
                text-sm leading-relaxed
                text-muted-foreground
                transition-colors
                hover:text-accent
                focus-visible:text-accent
              "
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <aside
      className="
        mb-8
        xl:absolute xl:inset-y-0 xl:left-full
        xl:ml-8 xl:mb-0 xl:w-52
      "
    >
      <div className="xl:hidden">
        <details className="rounded-lg border border-border p-4">
          <summary className="cursor-pointer text-sm font-semibold">{t('tableOfContents')}</summary>

          <div className="mt-4">{links}</div>
        </details>
      </div>

      <div
        className="
          hidden border-l border-border pl-4 pr-2
          xl:sticky xl:top-24 xl:block
          xl:max-h-[calc(100dvh-7rem)]
          xl:overflow-y-auto
        "
      >
        <p className="mb-3 text-sm font-semibold">{t('tableOfContents')}</p>

        {links}
      </div>
    </aside>
  );
}

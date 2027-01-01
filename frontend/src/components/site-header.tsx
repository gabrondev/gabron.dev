import { getTranslations } from 'next-intl/server';

import ThemeSwitcher from '@/app/theme/theme-switcher';
import LanguageSwitcher from '@/i18n/language-switcher';

import type { Locale } from '@/i18n/locale';
import type { routing } from '@/i18n/routing';

import { Link } from '@/i18n/navigation';

export type BlogPage = keyof typeof routing.pathnames;

interface SiteHeaderProps {
  currentPage: BlogPage | null;
  currentLocale: Locale;
  hrefs: Record<Locale, string>;
}

export default async function SiteHeader({ currentPage, currentLocale, hrefs }: SiteHeaderProps) {
  const t = await getTranslations('Navigation');

  const navigation = [
    {
      href: '/',
      label: t('posts'),
      active: currentPage === '/' || currentPage === '/posts/[slug]',
    },
    {
      href: '/tags',
      label: t('tags'),
      active: currentPage === '/tags' || currentPage === '/tags/[slug]',
    },
    {
      href: '/about',
      label: t('about'),
      active: currentPage === '/about',
    },
  ] as const;

  return (
    <header className="viewport-aligned sticky top-0 z-50 border-b border-border bg-background shadow-xs">
      <div className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-6 py-3 min-[420px]:flex min-[420px]:flex-wrap min-[420px]:gap-x-3 sm:gap-x-6 sm:py-4">
        <Link href="/" className="col-span-2 justify-self-center text-lg font-semibold">
          gabron.dev
        </Link>

        <nav
          aria-label={t('label')}
          className="flex flex-wrap items-center gap-3 text-sm min-[420px]:gap-2 sm:gap-4"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={currentPage === item.href ? 'page' : undefined}
              className={
                item.active
                  ? 'font-medium text-accent focus-visible:underline'
                  : 'text-muted-foreground hover:text-foreground hover:underline focus-visible:underline'
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-3">
          <LanguageSwitcher currentLocale={currentLocale} hrefs={hrefs} />

          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}

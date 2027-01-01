import { getTranslations } from 'next-intl/server';

import ThemeSwitcher from '@/app/theme/theme-switcher';
import LanguageSwitcher from '@/i18n/language-switcher';

import type { Locale } from '@/i18n/locale';
import type { routing } from '@/i18n/routing';

import { Link } from '@/i18n/navigation';

export type BlogPage = keyof typeof routing.pathnames;

interface SiteHeaderProps {
  currentPage: BlogPage;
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
    <header className="viewport-aligned border-b border-border">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-6 py-4">
        <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-3">
          <Link href="/" className="shrink-0 text-lg font-semibold">
            gabron.dev
          </Link>

          <nav aria-label={t('label')} className="flex flex-wrap items-center gap-4 text-sm">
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
        </div>

        <div className="ml-auto flex items-center gap-3">
          <LanguageSwitcher currentLocale={currentLocale} hrefs={hrefs} />

          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}

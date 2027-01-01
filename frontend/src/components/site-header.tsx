import { getTranslations } from 'next-intl/server';

import ThemeSwitcher from '@/app/theme/theme-switcher';
import LanguageSwitcher from '@/i18n/language-switcher';

import type { Locale } from '@/i18n/locale';
import { Link } from '@/i18n/navigation';

interface SiteHeaderProps {
  currentLocale: Locale;
  hrefs: Record<Locale, string>;
}

export default async function SiteHeader({ currentLocale, hrefs }: SiteHeaderProps) {
  const t = await getTranslations('Navigation');

  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-6 py-4">
        <Link href="/" className="text-lg font-semibold">
          gabron.dev
        </Link>

        <div className="flex flex-wrap items-center gap-4">
          <nav aria-label={t('label')} className="flex items-center gap-4 text-sm">
            <Link href="/" className="hover:underline focus-visible:underline">
              {t('posts')}
            </Link>

            <Link href="/tags" className="hover:underline focus-visible:underline">
              {t('tags')}
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher currentLocale={currentLocale} hrefs={hrefs} />

            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
}

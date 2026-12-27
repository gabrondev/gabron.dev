import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

import { LOCALES, type Locale } from './locale';

interface LanguageSwitcherProps {
  currentLocale: Locale;
  hrefs: Record<Locale, string>;
}

const labels: Record<Locale, string> = {
  'pt-BR': 'PT',
  en: 'EN',
};

const languageNames: Record<Locale, string> = {
  'pt-BR': 'Português',
  en: 'English',
};

export default async function LanguageSwitcher({ currentLocale, hrefs }: LanguageSwitcherProps) {
  const t = await getTranslations('LanguageSwitcher');

  return (
    <nav aria-label={t('label')} className="flex gap-3 text-sm">
      {LOCALES.map((locale) =>
        locale === currentLocale ? (
          <span
            key={locale}
            lang={locale}
            aria-label={languageNames[locale]}
            aria-current="page"
            className="font-semibold"
          >
            {labels[locale]}
          </span>
        ) : (
          <Link
            key={locale}
            href={hrefs[locale]}
            hrefLang={locale}
            lang={locale}
            aria-label={languageNames[locale]}
            className="opacity-60 hover:opacity-100"
          >
            {labels[locale]}
          </Link>
        ),
      )}
    </nav>
  );
}

import ThemeSwitcher from '@/app/theme/theme-switcher';
import LanguageSwitcher from '@/i18n/language-switcher';
import { Locale } from '@/i18n/locale';
import { Link } from '@/i18n/navigation';

interface SiteHeaderProps {
  currentLocale: Locale;
  hrefs: Record<Locale, string>;
}

export default function SiteHeader({ currentLocale, hrefs }: SiteHeaderProps) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold">
          gabron.dev
        </Link>

        <div className="flex items-center gap-3">
          <LanguageSwitcher currentLocale={currentLocale} hrefs={hrefs} />
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}

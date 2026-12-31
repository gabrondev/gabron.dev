import type { Locale } from '@/i18n/locale';
import { ReactNode } from 'react';
import SiteHeader from './site-header';
import SiteFooter from './site-footer';

interface BlogShellProps {
  children: ReactNode;
  currentLocale: Locale;
  hrefs: Record<Locale, string>;
}

export default function BlogShell({ children, currentLocale, hrefs }: BlogShellProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader currentLocale={currentLocale} hrefs={hrefs} />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">{children}</main>
      <SiteFooter />
    </div>
  );
}

import type { ReactNode } from 'react';
import type { Locale } from '@/i18n/locale';

import SiteHeader, { type BlogPage } from './site-header';
import SiteFooter from './site-footer';

interface BlogShellProps {
  children: ReactNode;
  currentPage: BlogPage | null;
  currentLocale: Locale;
  hrefs: Record<Locale, string>;
}

export default function BlogShell({ children, currentPage, currentLocale, hrefs }: BlogShellProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader currentPage={currentPage} currentLocale={currentLocale} hrefs={hrefs} />

      <main className="viewport-aligned flex-1">
        <div className="mx-auto w-full max-w-3xl px-6 py-12">{children}</div>
      </main>

      <SiteFooter />
    </div>
  );
}

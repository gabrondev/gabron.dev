'use client';

import { IconAlertCircle } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

interface ErrorPageProps {
  retry: () => void;
}

export default function ErrorPage({ retry }: ErrorPageProps) {
  const t = useTranslations('Error');

  return (
    <main className="viewport-aligned flex min-h-dvh items-center">
      <section className="mx-auto w-full max-w-3xl px-6 py-12 text-center">
        <IconAlertCircle
          size={40}
          stroke={1.5}
          aria-hidden="true"
          className="mx-auto mb-6 text-accent"
        />

        <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>

        <p className="mt-4 text-muted-foreground">{t('description')}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={retry}
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t('retry')}
          </button>

          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground hover:underline focus-visible:underline"
          >
            {t('back')}
          </Link>
        </div>
      </section>
    </main>
  );
}

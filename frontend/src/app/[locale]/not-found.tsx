import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import BlogShell from '@/components/blog-shell';
import BackLink from '@/shared/components/back-link';

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations('NotFound');

  return (
    <BlogShell
      currentPage={null}
      currentLocale={locale}
      hrefs={{
        'pt-BR': getPathname({
          locale: 'pt-BR',
          href: '/',
        }),
        en: getPathname({
          locale: 'en',
          href: '/',
        }),
      }}
    >
      <section>
        <p className="mb-4 font-mono text-sm font-medium text-accent">404</p>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t('title')}</h1>

        <p className="mt-4 leading-relaxed text-muted-foreground">{t('description')}</p>

        <BackLink href="/" label={t('back')} className="mt-8" />
      </section>
    </BlogShell>
  );
}

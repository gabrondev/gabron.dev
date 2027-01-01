import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';

import BlogShell from '@/components/blog-shell';

export default async function AboutPage() {
  const locale = await getLocale();
  const t = await getTranslations('About');

  return (
    <BlogShell
      currentPage="/about"
      currentLocale={locale}
      hrefs={{
        'pt-BR': getPathname({
          locale: 'pt-BR',
          href: '/about',
        }),
        en: getPathname({
          locale: 'en',
          href: '/about',
        }),
      }}
    >
      <h1 className="mb-4 text-3xl font-bold tracking-tight">{t('title')}</h1>

      <p className="leading-relaxed">{t('introduction')}</p>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-semibold tracking-tight">{t('blogTitle')}</h2>

        <p className="leading-relaxed">{t('blogDescription')}</p>
      </section>
    </BlogShell>
  );
}

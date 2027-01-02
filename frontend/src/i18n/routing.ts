import { defineRouting } from 'next-intl/routing';
import { DEFAULT_LOCALE, LOCALES } from './locale';

export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,

  localePrefix: {
    mode: 'always',
    prefixes: {
      'pt-BR': '/pt',
    },
  },

  localeDetection: false,
  localeCookie: false,
  alternateLinks: false,

  pathnames: {
    '/': '/',
    '/posts/[slug]': '/posts/[slug]',
    '/tags': '/tags',
    '/tags/[slug]': '/tags/[slug]',
    '/about': {
      'pt-BR': '/sobre',
      en: '/about',
    },
    '/posts/[slug]/markdown': '/posts/[slug]/markdown',
  },
});

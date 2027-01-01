import { Locale, Localized } from '@gabron/core';
import type { Locale as PrismaLocale } from '../generated/prisma/enums.js';

export const PRISMA_LOCALES = {
  'pt-BR': 'PT_BR',
  en: 'EN',
} satisfies Record<Locale, PrismaLocale>;

export function toLocalized<T extends { locale: PrismaLocale }>(
  translations: readonly T[],
): Localized<T> {
  const ptBr = translations.find((translation) => translation.locale === PRISMA_LOCALES['pt-BR']);

  const en = translations.find((translation) => translation.locale === PRISMA_LOCALES.en);

  if (!ptBr || !en) {
    throw new Error('Expected translations for all supported locales.');
  }

  return {
    'pt-BR': ptBr,
    en,
  };
}

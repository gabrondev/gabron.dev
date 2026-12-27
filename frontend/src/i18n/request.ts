import * as rootParams from 'next/root-params';
import { getRequestConfig } from 'next-intl/server';
import { LOCALES } from './locale';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';

export default getRequestConfig(async ({ locale }) => {
  const requestedLocale = locale ?? (await rootParams.locale());

  if (!hasLocale(LOCALES, requestedLocale)) {
    notFound();
  }

  return {
    locale: requestedLocale,
    messages: (await import(`../../messages/${requestedLocale}.json`)).default,
    timeZone: 'America/Sao_Paulo',
  };
});

import { Locale, LOCALES } from '@gabron/core';
import { BadRequestException } from '@nestjs/common';

export function parseLocale(value: unknown): Locale {
  const locale = LOCALES.find((locale) => locale === value);

  if (!locale) {
    throw new BadRequestException(
      `Invalid or missing locale. Supported locales: ${LOCALES.join(', ')}.`,
    );
  }

  return locale;
}

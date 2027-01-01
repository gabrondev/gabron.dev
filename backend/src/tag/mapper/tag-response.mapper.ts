import { Locale, Tag } from '@gabron/core';
import { TagResponseDto } from '../dto/tag-response-dto.js';

export function toTagResponseDto(tag: Tag, locale: Locale): TagResponseDto {
  const translation = tag.translations[locale];

  return {
    id: tag.id,
    name: translation.name,
    slug: translation.slug,
    alternates: {
      'pt-BR': tag.translations['pt-BR'].slug,
      en: tag.translations.en.slug,
    },
  };
}

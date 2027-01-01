import type { Locale, Tag } from '@gabron/core';
import type { TagReferenceDto } from '../dto/tag-response-dto.js';

export function toTagReferenceDto(tag: Tag, locale: Locale): TagReferenceDto {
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

import type { Locale, Localized } from '../../shared/locale.ts';
import { isValidSlug } from '../../shared/slug.ts';

export interface TagTranslation {
  readonly name: string;
  readonly slug: string;
}

export interface TagProps {
  id: string;
  translations: Localized<TagTranslation>;
}

export class Tag {
  readonly id: string;
  readonly translations: Localized<TagTranslation>;

  constructor(props: TagProps) {
    if (!props.id.trim()) {
      throw new Error('Tag ID is required.');
    }

    this.id = props.id;

    this.translations = {
      'pt-BR': this.normalizeTranslation(props.translations['pt-BR'], 'pt-BR'),
      en: this.normalizeTranslation(props.translations.en, 'en'),
    };
  }

  private normalizeTranslation(translation: TagTranslation, locale: Locale): TagTranslation {
    if (!translation) {
      throw new Error(`Tag translation is required for ${locale}.`);
    }

    const name = translation.name.trim();

    if (!name) {
      throw new Error(`Tag name is required for ${locale}.`);
    }

    if (!isValidSlug(translation.slug)) {
      throw new Error(`Invalid tag slug for ${locale}.`);
    }

    return {
      name,
      slug: translation.slug,
    };
  }
}

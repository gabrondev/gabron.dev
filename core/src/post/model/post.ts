import type { Locale, Localized } from '../../shared/locale.ts';
import type { Tag } from '../../tag/model/tag.ts';
import type { PostStatus } from './post-status.ts';
import { isValidSlug } from '../../shared/slug.ts';

export interface PostTranslation {
  readonly title: string;
  readonly slug: string | null;
  readonly description: string;
  readonly content: string;
  readonly headings: readonly PostHeading[];
}

export interface PostProps {
  id: string;
  translations: Localized<PostTranslation>;
  status: PostStatus;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date | null;
  tags: readonly Tag[];
}

export interface PostHeading {
  readonly id: string;
  readonly text: string;
  readonly level: 1 | 2 | 3 | 4 | 5 | 6;
}

export class Post {
  readonly id: string;
  readonly translations: Localized<PostTranslation>;
  readonly status: PostStatus;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly publishedAt: Date | null;
  readonly tags: readonly Tag[];

  constructor(props: PostProps) {
    if (!props.id.trim()) {
      throw new Error('Post ID is required.');
    }

    if (props.status === 'PUBLISHED' && !props.publishedAt) {
      throw new Error('Published post requires a publication date.');
    }

    this.id = props.id;
    this.status = props.status;

    this.translations = {
      'pt-BR': this.normalizeTranslation(props.translations['pt-BR'], 'pt-BR', props.status),
      en: this.normalizeTranslation(props.translations.en, 'en', props.status),
    };

    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
    this.publishedAt = props.publishedAt;
    this.tags = [...props.tags];
  }

  private normalizeTranslation(
    translation: PostTranslation,
    locale: Locale,
    status: PostStatus,
  ): PostTranslation {
    if (!translation) {
      throw new Error(`Post translation is required for ${locale}.`);
    }

    const title = translation.title.trim();
    const description = translation.description.trim();
    const { slug, content } = translation;

    if (slug !== null && !isValidSlug(slug)) {
      throw new Error(`Invalid post slug for ${locale}.`);
    }

    if (status === 'PUBLISHED') {
      if (!title) {
        throw new Error(`Published post requires a title for ${locale}.`);
      }

      if (!slug) {
        throw new Error(`Published post requires a slug for ${locale}.`);
      }

      if (!description) {
        throw new Error(`Published post requires a description for ${locale}.`);
      }

      if (!content.trim()) {
        throw new Error(`Published post requires content for ${locale}`);
      }
    }

    return { title, slug, description, content, headings: translation.headings };
  }
}

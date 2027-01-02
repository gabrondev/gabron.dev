import { describe, expect, it } from 'vitest';
import { LOCALES, Post, type Locale, type PostTranslation } from '../src/index.ts';
import { createPostProps } from './fixtures/post.ts';

function createLocalizedPostProps(locale: Locale, overrides: Partial<PostTranslation>) {
  const props = createPostProps();

  return {
    ...props,
    translations: {
      ...props.translations,
      [locale]: {
        ...props.translations[locale],
        ...overrides,
      },
    },
  };
}

describe('Post', () => {
  it('should create a valid bilingual published post', () => {
    const props = createPostProps();
    const post = new Post(props);

    expect(post.id).toBe(props.id);
    expect(post.translations).toEqual(props.translations);
    expect(post.status).toBe('PUBLISHED');
    expect(post.publishedAt).toEqual(props.publishedAt);
    expect(post.createdAt).toEqual(props.createdAt);
    expect(post.updatedAt).toEqual(props.updatedAt);
    expect(post.tags).toEqual(props.tags);
  });

  it('should reject an empty ID', () => {
    expect(() => new Post(createPostProps({ id: '' }))).toThrow();
  });

  it('should allow a draft with incomplete translations', () => {
    const translation: PostTranslation = {
      title: '',
      slug: null,
      description: '',
      content: '',
      headings: [],
    };

    const post = new Post(
      createPostProps({
        status: 'DRAFT',
        publishedAt: null,
        translations: {
          'pt-BR': translation,
          en: translation,
        },
      }),
    );

    expect(post.status).toBe('DRAFT');
    expect(post.publishedAt).toBeNull();
    expect(post.translations['pt-BR']).toEqual(translation);
    expect(post.translations.en).toEqual(translation);
  });

  it('should reject a published post without a publication date', () => {
    expect(() => new Post(createPostProps({ publishedAt: null }))).toThrow();
  });

  describe.each(LOCALES)('Translation: %s', (locale) => {
    it('should reject a missing translation', () => {
      const props = createPostProps();
      const translations = { ...props.translations };

      Reflect.deleteProperty(translations, locale);

      expect(() => new Post({ ...props, translations })).toThrow(
        `Post translation is required for ${locale}.`,
      );
    });

    it('should reject a published post without a title', () => {
      expect(() => new Post(createLocalizedPostProps(locale, { title: '' }))).toThrow();
    });

    it('should reject a published post without a slug', () => {
      expect(() => new Post(createLocalizedPostProps(locale, { slug: null }))).toThrow();
    });

    it('should reject a published post without a description', () => {
      expect(() => new Post(createLocalizedPostProps(locale, { description: '' }))).toThrow();
    });

    it('should reject a published post without content', () => {
      expect(() => new Post(createLocalizedPostProps(locale, { content: '   ' }))).toThrow();
    });

    it('should reject an invalid slug in a published post', () => {
      expect(() => new Post(createLocalizedPostProps(locale, { slug: 'invalid--slug' }))).toThrow();
    });

    it('should reject an invalid slug in a draft', () => {
      expect(
        () =>
          new Post({
            ...createLocalizedPostProps(locale, { slug: 'invalid--slug' }),
            status: 'DRAFT',
            publishedAt: null,
          }),
      ).toThrow();
    });

    it('should trim whitespace from the title and description', () => {
      const post = new Post(
        createLocalizedPostProps(locale, {
          title: '   Post title   ',
          description: '   Post description   ',
        }),
      );

      expect(post.translations[locale].title).toBe('Post title');
      expect(post.translations[locale].description).toBe('Post description');
    });

    it('should preserve Markdown content formatting', () => {
      const content = '# Heading\n\n    const value = 10;\n';

      const post = new Post(createLocalizedPostProps(locale, { content }));

      expect(post.translations[locale].content).toBe(content);
    });
  });
});

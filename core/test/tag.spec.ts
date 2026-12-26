import { describe, expect, it } from 'vitest';
import { LOCALES, Tag, type TagProps } from '../src/index.ts';

describe('Tag', () => {
  const props: TagProps = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    translations: {
      'pt-BR': {
        name: 'Programação',
        slug: 'programacao',
      },
      en: {
        name: 'Programming',
        slug: 'programming',
      },
    },
  };

  it('should create a valid bilingual tag', () => {
    const tag = new Tag(props);

    expect(tag.id).toBe(props.id);
    expect(tag.translations).toEqual(props.translations);
  });

  it('should reject an empty ID', () => {
    expect(() => new Tag({ ...props, id: '' })).toThrow();
  });

  it.each(LOCALES)('should trim whitespace from the name for %s', (locale) => {
    const tag = new Tag({
      ...props,
      translations: {
        ...props.translations,
        [locale]: {
          ...props.translations[locale],
          name: '   TypeScript   ',
        },
      },
    });

    expect(tag.translations[locale].name).toBe('TypeScript');
  });

  it.each(LOCALES)('should reject an empty name for %s', (locale) => {
    expect(
      () =>
        new Tag({
          ...props,
          translations: {
            ...props.translations,
            [locale]: {
              ...props.translations[locale],
              name: '',
            },
          },
        }),
    ).toThrow();
  });

  it.each(LOCALES)('should reject an invalid slug for %s', (locale) => {
    expect(
      () =>
        new Tag({
          ...props,
          translations: {
            ...props.translations,
            [locale]: {
              ...props.translations[locale],
              slug: 'slug--invalido',
            },
          },
        }),
    ).toThrow();
  });
});

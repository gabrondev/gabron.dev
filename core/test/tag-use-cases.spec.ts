import { describe, expect, it, vi } from 'vitest';

import {
  LOCALES,
  Tag,
  ListPublicTags,
  GetPublicTagBySlug,
  type TagRepository,
  type PublicTagListItem,
  type PublicTagDetails,
} from '../src/index.ts';

import { createPublishedPostListItem } from './fixtures/post.ts';

function createRepositoryMock() {
  return {
    findAllPublic: vi.fn<TagRepository['findAllPublic']>().mockResolvedValue([]),

    findPublicBySlug: vi.fn<TagRepository['findPublicBySlug']>().mockResolvedValue(null),
  } satisfies TagRepository;
}

const learningTag = new Tag({
  id: '550e8400-e29b-41d4-a716-446655440010',
  translations: {
    'pt-BR': {
      name: 'Aprendizado',
      slug: 'aprendizado',
    },
    en: {
      name: 'Learning',
      slug: 'learning',
    },
  },
});

const backendTag = new Tag({
  id: '550e8400-e29b-41d4-a716-446655440011',
  translations: {
    'pt-BR': {
      name: 'Backend',
      slug: 'backend',
    },
    en: {
      name: 'Backend',
      slug: 'backend',
    },
  },
});

const learningListItem: PublicTagListItem = {
  tag: learningTag,
  publishedPostCount: 3,
};

const backendListItem: PublicTagListItem = {
  tag: backendTag,
  publishedPostCount: 5,
};

describe.each(LOCALES)('ListPublicTags: %s', (locale) => {
  it('should return public tags sorted alphabetically by locale', async () => {
    const repository = createRepositoryMock();

    const expected =
      locale === 'pt-BR'
        ? [learningListItem, backendListItem]
        : [backendListItem, learningListItem];

    const unordered = [...expected].reverse();

    repository.findAllPublic.mockResolvedValue(unordered);

    const useCase = new ListPublicTags(repository);

    const result = await useCase.execute(locale);

    expect(result).toEqual(expected);
    expect(repository.findAllPublic).toHaveBeenCalledTimes(1);
  });

  it('should not mutate the repository result', async () => {
    const repository = createRepositoryMock();

    const tags = [learningListItem, backendListItem];
    const original = [...tags];

    repository.findAllPublic.mockResolvedValue(tags);

    const useCase = new ListPublicTags(repository);

    const result = await useCase.execute(locale);

    expect(tags).toEqual(original);
    expect(result).not.toBe(tags);
  });

  it('should return an empty list when no public tags exist', async () => {
    const repository = createRepositoryMock();
    const useCase = new ListPublicTags(repository);

    const result = await useCase.execute(locale);

    expect(result).toEqual([]);
  });
});

describe.each(LOCALES)('GetPublicTagBySlug: %s', (locale) => {
  it('should return the public tag matching the slug and locale', async () => {
    const repository = createRepositoryMock();

    const post = createPublishedPostListItem({
      tags: [learningTag],
    });

    const details: PublicTagDetails = {
      tag: learningTag,
      posts: [post],
    };

    repository.findPublicBySlug.mockResolvedValue(details);

    const useCase = new GetPublicTagBySlug(repository);
    const slug = learningTag.translations[locale].slug;

    const result = await useCase.execute(slug, locale);

    expect(result).toEqual(details);
    expect(repository.findPublicBySlug).toHaveBeenCalledExactlyOnceWith(slug, locale);
  });

  it('should return null when no public tag matches the slug', async () => {
    const repository = createRepositoryMock();
    const useCase = new GetPublicTagBySlug(repository);

    const slug = 'non-existent-tag';

    const result = await useCase.execute(slug, locale);

    expect(result).toBeNull();
    expect(repository.findPublicBySlug).toHaveBeenCalledExactlyOnceWith(slug, locale);
  });

  it('should not query the repository when the slug is invalid', async () => {
    const repository = createRepositoryMock();
    const useCase = new GetPublicTagBySlug(repository);

    const result = await useCase.execute('invalid--slug', locale);

    expect(result).toBeNull();
    expect(repository.findPublicBySlug).not.toHaveBeenCalled();
  });
});

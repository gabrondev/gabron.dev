import { describe, expect, it, vi } from 'vitest';

import {
  LOCALES,
  Post,
  ListPublishedPosts,
  GetPublishedPostBySlug,
  type PostRepository,
} from '../src/index.ts';

import { createPostProps, createPublishedPostListItem } from './fixtures/post.ts';

function createRepositoryMock() {
  return {
    findAllPublished: vi.fn<PostRepository['findAllPublished']>().mockResolvedValue([]),

    findPublishedBySlug: vi.fn<PostRepository['findPublishedBySlug']>().mockResolvedValue(null),
  } satisfies PostRepository;
}

describe('ListPublishedPosts', () => {
  it('should return published post list items', async () => {
    const post = createPublishedPostListItem();
    const repository = createRepositoryMock();

    repository.findAllPublished.mockResolvedValue([post]);

    const useCase = new ListPublishedPosts(repository);

    const result = await useCase.execute();

    expect(result).toEqual([post]);
    expect(repository.findAllPublished).toHaveBeenCalledTimes(1);
  });

  it('should return an empty list when no published posts exist', async () => {
    const repository = createRepositoryMock();
    const useCase = new ListPublishedPosts(repository);

    const result = await useCase.execute();

    expect(result).toEqual([]);
  });
});

describe.each(LOCALES)('GetPublishedPostBySlug: %s', (locale) => {
  it('should return the published post matching the slug and locale', async () => {
    const post = new Post(createPostProps());
    const repository = createRepositoryMock();

    repository.findPublishedBySlug.mockResolvedValue(post);

    const useCase = new GetPublishedPostBySlug(repository);
    const slug = post.translations[locale].slug;

    if (!slug) {
      throw new Error('Test fixture requires a valid slug.');
    }

    const result = await useCase.execute(slug, locale);

    expect(result).toEqual(post);
    expect(repository.findPublishedBySlug).toHaveBeenCalledExactlyOnceWith(slug, locale);
  });

  it('should return null when the published post does not exist', async () => {
    const repository = createRepositoryMock();
    const useCase = new GetPublishedPostBySlug(repository);

    const slug = 'non-existent-post';
    const result = await useCase.execute(slug, locale);

    expect(result).toBeNull();
    expect(repository.findPublishedBySlug).toHaveBeenCalledExactlyOnceWith(slug, locale);
  });

  it('should not query the repository when the slug is invalid', async () => {
    const repository = createRepositoryMock();
    const useCase = new GetPublishedPostBySlug(repository);

    const result = await useCase.execute('invalid--slug', locale);

    expect(result).toBeNull();
    expect(repository.findPublishedBySlug).not.toHaveBeenCalled();
  });
});

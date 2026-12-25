import { describe, expect, it, vi } from 'vitest';

import {
  Post,
  ListPublishedPosts,
  GetPublishedPostBySlug,
  type PostRepository,
} from '../src/index.ts';

import { createPostProps } from './fixtures/post.ts';

function createRepositoryMock() {
  return {
    findAllPublished: vi.fn<PostRepository['findAllPublished']>().mockResolvedValue([]),

    findPublishedBySlug: vi.fn<PostRepository['findPublishedBySlug']>().mockResolvedValue(null),
  } satisfies PostRepository;
}

describe('ListPublishedPosts', () => {
  it('deve retornar os artigos publicados', async () => {
    const post = new Post(createPostProps());
    const repository = createRepositoryMock();

    repository.findAllPublished.mockResolvedValue([post]);

    const useCase = new ListPublishedPosts(repository);

    const result = await useCase.execute();

    expect(result).toEqual([post]);
    expect(repository.findAllPublished).toHaveBeenCalledTimes(1);
  });

  it('deve retornar uma lista vazia quando não houver artigos', async () => {
    const repository = createRepositoryMock();
    const useCase = new ListPublishedPosts(repository);

    const result = await useCase.execute();

    expect(result).toEqual([]);
  });
});

describe('GetPublishedPostBySlug', () => {
  it('deve retornar o artigo correspondente ao slug', async () => {
    const post = new Post(createPostProps());
    const repository = createRepositoryMock();

    repository.findPublishedBySlug.mockResolvedValue(post);

    const useCase = new GetPublishedPostBySlug(repository);

    const result = await useCase.execute(post.slug);

    expect(result).toEqual(post);
    expect(repository.findPublishedBySlug).toHaveBeenCalledWith(post.slug);
  });

  it('deve retornar null quando o artigo não existir', async () => {
    const repository = createRepositoryMock();
    const useCase = new GetPublishedPostBySlug(repository);

    const result = await useCase.execute('artigo-inexistente');

    expect(result).toBeNull();
  });

  it('não deve consultar o repositório quando o slug for inválido', async () => {
    const repository = createRepositoryMock();
    const useCase = new GetPublishedPostBySlug(repository);

    const result = await useCase.execute('slug--invalido');

    expect(result).toBeNull();
    expect(repository.findPublishedBySlug).not.toHaveBeenCalled();
  });
});

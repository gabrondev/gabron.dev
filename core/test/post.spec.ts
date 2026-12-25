import { describe, expect, it } from 'vitest';
import { Post } from '../src/index.ts';
import { createPostProps } from './fixtures/post.ts';

describe('Post', () => {
  it('deve criar um artigo publicado válido', () => {
    const props = createPostProps();
    const post = new Post(props);

    expect(post.id).toBe(props.id);
    expect(post.title).toBe(props.title);
    expect(post.status).toBe('PUBLISHED');
    expect(post.publishedAt).toEqual(props.publishedAt);
    expect(post.tags).toHaveLength(1);
    expect(post.createdAt).toEqual(props.createdAt);
    expect(post.updatedAt).toEqual(props.updatedAt);
  });

  it('deve permitir um rascunho com conteúdo incompleto', () => {
    const post = new Post(
      createPostProps({
        title: '',
        description: '',
        content: '',
        status: 'DRAFT',
        publishedAt: null,
      }),
    );

    expect(post.status).toBe('DRAFT');
    expect(post.publishedAt).toBeNull();
  });

  it('deve rejeitar um artigo publicado sem data de publicação', () => {
    expect(
      () =>
        new Post(
          createPostProps({
            publishedAt: null,
          }),
        ),
    ).toThrow();
  });

  it('deve rejeitar um artigo publicado sem título', () => {
    expect(
      () =>
        new Post(
          createPostProps({
            title: '',
          }),
        ),
    ).toThrow();
  });

  it('deve rejeitar um artigo publicado sem descrição', () => {
    expect(
      () =>
        new Post(
          createPostProps({
            description: '',
          }),
        ),
    ).toThrow();
  });

  it('deve rejeitar um artigo publicado sem conteúdo', () => {
    expect(
      () =>
        new Post(
          createPostProps({
            content: '',
          }),
        ),
    ).toThrow();
  });

  it('deve rejeitar um slug inválido', () => {
    expect(
      () =>
        new Post(
          createPostProps({
            slug: 'artigo--invalido',
          }),
        ),
    ).toThrow();
  });

  it('deve preservar a formatação do conteúdo Markdown', () => {
    const content = '# Título\n\n    const value = 10;\n';

    const post = new Post(createPostProps({ content }));

    expect(post.content).toBe(content);
  });
});

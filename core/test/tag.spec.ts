import { describe, expect, it } from 'vitest';
import { Tag } from '../src/index.ts';

describe('Tag', () => {
  const props = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    name: 'TypeScript',
    slug: 'typescript',
  };

  it('deve criar uma tag válida', () => {
    const tag = new Tag(props);

    expect(tag.id).toBe(props.id);
    expect(tag.name).toBe(props.name);
    expect(tag.slug).toBe(props.slug);
  });

  it('deve remover espaços excedentes do nome', () => {
    const tag = new Tag({
      ...props,
      name: '   TypeScript   ',
    });

    expect(tag.name).toBe('TypeScript');
  });

  it('deve rejeitar um ID vazio', () => {
    expect(
      () =>
        new Tag({
          ...props,
          id: '',
        }),
    ).toThrow();
  });

  it('deve rejeitar um nome vazio', () => {
    expect(
      () =>
        new Tag({
          ...props,
          name: '',
        }),
    ).toThrow();
  });

  it('deve rejeitar um slug inválido', () => {
    expect(() => {
      expect(
        () =>
          new Tag({
            ...props,
            slug: 'TypeScript inválido',
          }),
      ).toThrow();
    });
  });
});

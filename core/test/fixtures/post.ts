import { Tag, type PostProps } from '../../src/index.ts';

export function createPostProps(overrides: Partial<PostProps> = {}): PostProps {
  return {
    id: '550e8400-e29b-41d4-a716-446655440001',
    title: 'Introdução ao TypeScript',
    slug: 'introducao-ao-typescript',
    description: 'Aprendendo os fundamentos do TypeScript.',
    content: '# Introdução\n\nMeu primeiro artigo.',
    status: 'PUBLISHED',
    createdAt: new Date('2026-12-24T10:00:00Z'),
    updatedAt: new Date('2026-12-24T11:00:00Z'),
    publishedAt: new Date('2026-12-24T11:00:00Z'),
    tags: [
      new Tag({
        id: '550e8400-e29b-41d4-a716-446655440000',
        translations: {
          'pt-BR': {
            name: 'TypeScript',
            slug: 'typescript',
          },
          en: {
            name: 'TypeScript',
            slug: 'typescript',
          },
        },
      }),
    ],
    ...overrides,
  };
}

import { Tag, type PostProps, type PublishedPostListItem } from '../../src/index.ts';

export function createPostProps(overrides: Partial<PostProps> = {}): PostProps {
  return {
    id: '550e8400-e29b-41d4-a716-446655440001',
    translations: {
      'pt-BR': {
        title: 'Introdução ao TypeScript',
        slug: 'introducao-ao-typescript',
        description: 'Aprendendo os fundamentos do TypeScript.',
        content: '## Introdução\n\nMeu primeiro artigo.',
        headings: [
          {
            id: 'section-introducao',
            text: 'Introdução',
            level: 2,
          },
        ],
      },
      en: {
        title: 'Introduction to TypeScript',
        slug: 'introduction-to-typescript',
        description: 'Learning the fundamentals of TypeScript.',
        content: '## Introduction\n\nMy first article.',
        headings: [
          {
            id: 'section-introduction',
            text: 'Introduction',
            level: 2,
          },
        ],
      },
    },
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

export function createPublishedPostListItem(
  overrides: Partial<PublishedPostListItem> = {},
): PublishedPostListItem {
  const post = createPostProps();

  const ptBr = post.translations['pt-BR'];
  const en = post.translations.en;

  if (!ptBr.slug || !en.slug || !post.publishedAt) {
    throw new Error('Test fixture requires a published post.');
  }

  return {
    id: post.id,
    translations: {
      'pt-BR': {
        title: ptBr.title,
        slug: ptBr.slug,
        description: ptBr.description,
      },
      en: {
        title: en.title,
        slug: en.slug,
        description: en.description,
      },
    },
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    tags: post.tags,
    ...overrides,
  };
}

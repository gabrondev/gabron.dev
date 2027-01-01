import { Localized } from '../../shared/locale.ts';
import { Tag } from '../../tag/model/tag.ts';
import { PostTranslation } from './post.ts';

export interface PublishedPostListItem {
  readonly id: string;
  readonly translations: Localized<
    Pick<PostTranslation, 'title' | 'description'> & { readonly slug: string }
  >;
  readonly publishedAt: Date;
  readonly updatedAt: Date;
  readonly tags: readonly Tag[];
}

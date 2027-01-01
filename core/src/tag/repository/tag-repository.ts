import type { Locale } from '../../shared/locale.ts';
import type { PublicTagListItem, PublicTagDetails } from '../model/public-tag.ts';

export interface TagRepository {
  findAllPublic(): Promise<PublicTagListItem[]>;

  findPublicBySlug(slug: string, locale: Locale): Promise<PublicTagDetails | null>;
}

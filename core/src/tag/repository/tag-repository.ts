import type { Locale } from '../../shared/locale.ts';
import type { PublicTagSummary, PublicTagDetails } from '../model/public-tag.ts';

export interface TagRepository {
  findAllPublic(): Promise<PublicTagSummary[]>;

  findPublicBySlug(slug: string, locale: Locale): Promise<PublicTagDetails | null>;
}

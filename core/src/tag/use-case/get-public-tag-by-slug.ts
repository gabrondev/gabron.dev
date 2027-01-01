import { Locale } from '../../shared/locale.ts';
import { isValidSlug } from '../../shared/slug.ts';
import { PublicTagDetails } from '../model/public-tag.ts';
import { TagRepository } from '../repository/tag-repository.ts';

export class GetPublicTagBySlug {
  constructor(private readonly repository: TagRepository) {}

  async execute(slug: string, locale: Locale): Promise<PublicTagDetails | null> {
    if (!isValidSlug(slug)) {
      return null;
    }

    return this.repository.findPublicBySlug(slug, locale);
  }
}

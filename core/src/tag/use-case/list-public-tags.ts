import { Locale } from '../../shared/locale.ts';
import { PublicTagListItem } from '../model/public-tag.ts';
import type { TagRepository } from '../repository/tag-repository.ts';

export class ListPublicTags {
  constructor(private readonly repository: TagRepository) {}

  async execute(locale: Locale): Promise<PublicTagListItem[]> {
    const tags = await this.repository.findAllPublic();

    const collator = new Intl.Collator(locale, { sensitivity: 'base' });

    return [...tags].sort((a, b) =>
      collator.compare(a.tag.translations[locale].name, b.tag.translations[locale].name),
    );
  }
}

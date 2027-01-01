import type { Localized } from '@gabron/core';

export interface TagReferenceDto {
  id: string;
  name: string;
  slug: string;
  alternates: Localized<string>;
}

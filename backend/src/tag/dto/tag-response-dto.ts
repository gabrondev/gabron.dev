import type { Localized } from '@gabron/core';

export interface TagResponseDto {
  id: string;
  name: string;
  slug: string;
  alternates: Localized<string>;
}

import { isValidSlug } from '../../shared/slug.ts';

export interface TagProps {
  id: string;
  name: string;
  slug: string;
}

export class Tag {
  readonly id: string;
  readonly name: string;
  readonly slug: string;

  constructor(props: TagProps) {
    const name = props.name.trim();

    if (!props.id.trim()) {
      throw new Error('Tag ID is required.');
    }

    if (!name) {
      throw new Error('Tag name is required.');
    }

    if (!isValidSlug(props.slug)) {
      throw new Error('Invalid tag slug.');
    }

    this.id = props.id;
    this.name = name;
    this.slug = props.slug;
  }
}

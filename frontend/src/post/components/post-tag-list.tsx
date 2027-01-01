import { Link } from '@/i18n/navigation';
import type { TagReferenceResponse } from '@/tag/model/tag-response';

interface PostTagListProps {
  tags: readonly TagReferenceResponse[];
  className?: string;
}

export default function PostTagList({ tags, className = '' }: PostTagListProps) {
  if (tags.length === 0) {
    return null;
  }

  return (
    <ul className={`flex flex-wrap gap-x-2 gap-y-1 text-sm text-muted-foreground ${className}`}>
      {tags.map((tag, index) => (
        <li key={tag.id} className="flex items-center gap-2">
          {index > 0 && <span aria-hidden="true">·</span>}

          <Link
            href={{
              pathname: '/tags/[slug]',
              params: { slug: tag.slug },
            }}
            className="hover:underline focus-visible:underline"
          >
            {tag.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

import { IconArrowLeft } from '@tabler/icons-react';
import type { ComponentProps } from 'react';

import { Link } from '@/i18n/navigation';

interface BackLinkProps {
  href: ComponentProps<typeof Link>['href'];
  label: string;
  className?: string;
}

export default function BackLink({ href, label, className = '' }: BackLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground hover:underline focus-visible:underline ${className}`}
    >
      <IconArrowLeft size={16} stroke={1.75} aria-hidden="true" />

      {label}
    </Link>
  );
}

import { IconDownload } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

interface PostMarkdownDownloadProps {
  href: string;
}

export default function PostMarkdownDownload({ href }: PostMarkdownDownloadProps) {
  const t = useTranslations('Post');

  return (
    <a
      href={href}
      download
      className="
        inline-flex items-center gap-1.5
        rounded-sm text-sm text-muted-foreground
        transition-colors hover:text-accent
        focus-visible:text-accent
      "
    >
      <IconDownload size={16} aria-hidden="true" />

      {t('downloadMarkdown')}
    </a>
  );
}

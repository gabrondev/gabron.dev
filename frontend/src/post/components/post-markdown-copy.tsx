'use client';

import { useEffect, useState } from 'react';
import { IconAlertCircle, IconCheck, IconCopy, IconLoader2 } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

interface PostMarkdownCopyProps {
  href: string;
}

type CopyStatus = 'idle' | 'copying' | 'copied' | 'error';

export default function PostMarkdownCopy({ href }: PostMarkdownCopyProps) {
  const t = useTranslations('Post');
  const [status, setStatus] = useState<CopyStatus>('idle');

  useEffect(() => {
    if (status === 'idle' || status === 'copying') {
      return;
    }

    const timeout = window.setTimeout(() => {
      setStatus('idle');
    }, 2000);

    return () => window.clearTimeout(timeout);
  }, [status]);

  async function handleCopy() {
    setStatus('copying');

    try {
      if (!navigator.clipboard?.write || typeof ClipboardItem === 'undefined') {
        throw new Error('Clipboard API is unavailable.');
      }

      const content = fetch(href)
        .then((response) => {
          if (!response.ok) {
            throw new Error('Failed to fetch markdown.');
          }

          return response.text();
        })
        .then((markdown) => {
          return new Blob([markdown], {
            type: 'text/plain',
          });
        });

      await navigator.clipboard.write([
        new ClipboardItem({
          'text/plain': content,
        }),
      ]);

      setStatus('copied');
    } catch {
      setStatus('error');
    }
  }

  const Icon =
    status === 'copying'
      ? IconLoader2
      : status === 'copied'
        ? IconCheck
        : status === 'error'
          ? IconAlertCircle
          : IconCopy;

  const label =
    status === 'copying'
      ? t('copyingMarkdown')
      : status === 'copied'
        ? t('markdownCopied')
        : status === 'error'
          ? t('markdownCopyError')
          : t('copyMarkdown');

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={status === 'copying'}
      className="
        inline-flex items-center gap-1.5
        rounded-sm text-sm text-muted-foreground
        cursor-pointer transition-colors
        hover:text-accent focus-visible:text-accent
        disabled:cursor-wait disabled:opacity-60
      "
    >
      <Icon
        size={16}
        aria-hidden="true"
        className={status === 'copying' ? 'motion-safe:animate-spin' : undefined}
      />

      <span aria-live="polite">{label}</span>
    </button>
  );
}

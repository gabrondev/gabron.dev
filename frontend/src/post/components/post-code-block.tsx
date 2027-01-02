'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { IconCopy, IconCheck, IconAlertCircle } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

interface PostCodeBlockProps {
  language: string;
  children: ReactNode;
}

type CopyStatus = 'idle' | 'copied' | 'error';

export default function PostCodeBlock({ language, children }: PostCodeBlockProps) {
  const t = useTranslations('Post');
  const contentRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<CopyStatus>('idle');

  useEffect(() => {
    if (status === 'idle') {
      return;
    }

    const timeout = window.setTimeout(() => {
      setStatus('idle');
    }, 2000);

    return () => window.clearTimeout(timeout);
  }, [status]);

  async function handleCopy() {
    const content = contentRef.current?.querySelector('pre > code')?.textContent;

    if (content == null) {
      setStatus('error');
      return;
    }

    try {
      await navigator.clipboard.writeText(content);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
  }

  const Icon = status === 'copied' ? IconCheck : status === 'error' ? IconAlertCircle : IconCopy;

  const label =
    status === 'copied' ? t('codeCopied') : status === 'error' ? t('codeCopyError') : t('copyCode');

  return (
    <div className="code-block">
      <div className="code-block-header">
        <span className="code-block-language">
          {language === 'text' ? t('plainText') : language}
        </span>

        <button type="button" className="code-block-copy" onClick={handleCopy}>
          <Icon size={16} aria-hidden="true" />

          <span aria-live="polite">{label}</span>
        </button>
      </div>

      <div ref={contentRef}>{children}</div>
    </div>
  );
}

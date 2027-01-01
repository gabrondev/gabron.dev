'use client';

import { IconMoon, IconSun } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';

const subscribe = () => () => undefined;

export default function ThemeSwitcher() {
  const t = useTranslations('ThemeSwitcher');
  const { resolvedTheme, setTheme } = useTheme();

  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const isReady = isClient && (resolvedTheme === 'light' || resolvedTheme === 'dark');

  const currentTheme = isReady && resolvedTheme === 'dark' ? 'dark' : 'light';

  const nextTheme = currentTheme === 'light' ? 'dark' : 'light';

  const Icon = currentTheme === 'light' ? IconSun : IconMoon;

  const label = t('changeTheme', {
    current: t(currentTheme),
    next: t(nextTheme),
  });

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={!isReady}
      onClick={() => setTheme(nextTheme)}
      className="
        inline-flex size-10 shrink-0 items-center justify-center
        rounded-md text-muted-foreground transition-colors
        hover:bg-surface hover:text-foreground
        focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-accent
        disabled:opacity-50
      "
    >
      <Icon
        size={20}
        stroke={1.75}
        aria-hidden="true"
        className={isReady ? undefined : 'invisible'}
      />
    </button>
  );
}

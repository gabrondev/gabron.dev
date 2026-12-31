'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';

const subscribe = () => () => undefined;

const NEXT_THEME = {
  light: 'dark',
  dark: 'system',
  system: 'light',
} as const;

const THEME_ICONS = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

export default function ThemeSwitcher() {
  const t = useTranslations('ThemeSwitcher');
  const { theme, setTheme } = useTheme();

  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const currentTheme =
    isClient && (theme === 'light' || theme === 'dark' || theme === 'system') ? theme : 'system';

  const nextTheme = NEXT_THEME[currentTheme];
  const Icon = THEME_ICONS[currentTheme];

  const label = t('changeTheme', {
    current: t(currentTheme),
    next: t(nextTheme),
  });

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={!isClient}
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
      <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}

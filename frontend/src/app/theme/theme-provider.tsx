'use client';

import { useLayoutEffect } from 'react';
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps,
  useTheme,
} from 'next-themes';

function ThemePaintSync() {
  const { resolvedTheme } = useTheme();

  useLayoutEffect(() => {
    if (resolvedTheme === 'light' || resolvedTheme === 'dark') {
      document.documentElement.dataset.theme = resolvedTheme;
    }
  }, [resolvedTheme]);

  return null;
}

export default function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      {...props}
      scriptProps={{
        type: typeof document === 'undefined' ? 'text/javascript' : 'text/plain',
      }}
    >
      <ThemePaintSync />
      {children}
    </NextThemesProvider>
  );
}

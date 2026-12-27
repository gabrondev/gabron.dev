import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';
import globals from 'globals';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';
import { fileURLToPath } from 'node:url';

export default defineConfig(
  globalIgnores([
    '**/dist/**',
    '**/.next/**',
    '**/out/**',
    '**/coverage/**',
    '**/next-env.d.ts',
    'eslint.config.mjs',
    'src/generated/prisma/**',
  ]),

  {
    files: [
      'backend/**/*.{js,mjs,cjs,ts,mts,cts}',
      'core/**/*.{js,mjs,cjs,ts,mts,cts}',
      'eslint.config.mjs',
    ],
    extends: [js.configs.recommended, tseslint.configs.recommended],
  },

  {
    files: ['backend/**/*.{js,mjs,ts,mts}'],
    languageOptions: {
      globals: globals.node,
    },
  },

  {
    files: ['frontend/**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    extends: [nextVitals, nextTypescript],
    settings: {
      next: {
        rootDir: fileURLToPath(new URL('./frontend', import.meta.url)),
      },
    },
  },

  prettier,
);

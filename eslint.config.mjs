import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';
import globals from 'globals';
import prettier from 'eslint-config-prettier/flat';

export default defineConfig(
  globalIgnores(['**/dist/**', '**/.next/**', '**/out/**', '**/coverage/**', '**/next-env.d.ts']),

  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
  },

  {
    files: ['backend/**/*.{js,mjs,ts,mts}'],
    languageOptions: {
      globals: globals.node,
    },
  },

  prettier,
);

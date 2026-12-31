import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

export default tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      globals: { ...globals.browser },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      curly: ['error', 'all'],
      'no-console': 'error',
      'no-restricted-imports': ['error', {
        paths: [
          { name: '@mui/material/Typography', message: 'Use Title/Text components instead of Typography.' },
          { name: '@mui/material', importNames: ['Typography'], message: 'Use Title/Text components instead of Typography.' },
        ],
      }],
    },
  },
  prettier,
  { files: ['src/components/Typography/Title.tsx', 'src/components/Typography/Text.tsx'], rules: { 'no-restricted-imports': 'off' } },
  { ignores: ['dist', 'node_modules', 'playwright-report'] },
);

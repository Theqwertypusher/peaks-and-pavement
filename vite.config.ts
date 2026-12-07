import { defineConfig } from 'vite-plus';

const siteImport = {
  group: ['@/site/*', '**/site/content'],
  message: 'Only src/pages may read Site Config. Pass this component its slice as props instead.',
};

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts', 'lint/**/*.test.js'],
  },
  fmt: {
    ignorePatterns: ['dist/**', '.astro/**', 'pnpm-lock.yaml'],
    singleQuote: true,
    printWidth: 120,
    sortPackageJson: true,
  },
  lint: {
    ignorePatterns: ['dist/**', '.astro/**'],
    plugins: ['typescript', 'unicorn', 'react', 'jsx-a11y', 'import', 'promise', 'oxc'],
    jsPlugins: ['./lint/comment-policy.js'],
    categories: {
      correctness: 'error',
      suspicious: 'error',
      perf: 'error',
    },
    options: {
      typeAware: true,
      typeCheck: true,
    },
    rules: {
      'local/prefixed-comments-only': 'error',
      'typescript/no-explicit-any': 'error',
      'typescript/no-non-null-assertion': 'error',
      'typescript/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
      'typescript/ban-ts-comment': ['error', { 'ts-expect-error': 'allow-with-description', 'ts-ignore': true }],
      'typescript/no-floating-promises': 'error',
      'typescript/no-misused-promises': 'error',
      'typescript/switch-exhaustiveness-check': 'error',
      'typescript/only-throw-error': 'error',
      'no-console': 'error',
      'no-warning-comments': 'error',
      'no-empty': 'error',
      'no-useless-catch': 'error',
      'max-lines': ['error', { max: 200, skipBlankLines: true }],
      'max-lines-per-function': ['error', { max: 80, skipBlankLines: true }],
      'max-depth': ['error', 3],
      'max-params': ['error', 3],
      'import/no-cycle': 'error',
      'react/no-array-index-key': 'error',
      'react/no-danger': 'error',
      'react/react-in-jsx-scope': 'off',
      'import/no-unassigned-import': ['error', { allow: ['**/*.css'] }],
      'jsx-a11y/label-has-associated-control': 'error',
      'jsx-a11y/no-autofocus': 'error',
      'unicorn/no-abusive-eslint-disable': 'error',
    },
    overrides: [
      {
        files: ['src/components/atoms/**'],
        rules: {
          'no-restricted-imports': [
            'error',
            {
              patterns: [
                {
                  group: ['@/components/molecules/*', '@/components/organisms/*'],
                  message: 'Atoms import nothing from other component levels.',
                },
                siteImport,
              ],
            },
          ],
        },
      },
      {
        files: ['src/components/molecules/**'],
        rules: {
          'no-restricted-imports': [
            'error',
            {
              patterns: [
                {
                  group: ['@/components/organisms/*'],
                  message: 'Molecules may import atoms only. Move shared parts down a level.',
                },
                siteImport,
              ],
            },
          ],
        },
      },
      {
        files: ['src/components/organisms/**'],
        rules: {
          'no-restricted-imports': [
            'error',
            {
              patterns: [
                {
                  group: ['@/components/organisms/*', './*'],
                  message: 'Sections never import other sections. Move shared parts to molecules/.',
                },
                siteImport,
              ],
            },
          ],
        },
      },
      {
        files: ['**/*.test.ts'],
        rules: {
          'max-lines-per-function': 'off',
        },
      },
    ],
  },
});

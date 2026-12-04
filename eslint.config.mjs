import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'

const eslintConfig = defineConfig([
  globalIgnores(['**/dist/**', 'build/**', 'storybook-static/**', '**/*.module.d.css.ts']),
  ...tseslint.configs.recommended,
  {
    rules: {
      'no-console': 'error',
    },
  },
])

export default eslintConfig

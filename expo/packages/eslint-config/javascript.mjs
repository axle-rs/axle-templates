import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'

export default defineConfig([
    globalIgnores(['**/dist/', '**/build/', '**/coverage/', '**/storybook-static/']),
    js.configs.recommended,
    { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
    { files: ['**/*.{ts,tsx,mts,cts}'], rules: { 'no-undef': 'off' } },
])

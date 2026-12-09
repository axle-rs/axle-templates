import { defineConfig } from 'eslint/config'
import shared from '@repo/eslint-config'

export default defineConfig([shared, { files: ['**/*.js'], languageOptions: { sourceType: 'commonjs' } }])

import { defineConfig, globalIgnores } from 'eslint/config'
import base from '@repo/eslint-config'

export default defineConfig([
    base,
    globalIgnores(['.expo/']),
    {
        rules: {
            '@typescript-eslint/no-require-imports': 'off',
        },
    },
])

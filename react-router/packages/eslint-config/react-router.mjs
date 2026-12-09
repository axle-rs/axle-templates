import { defineConfig, globalIgnores } from 'eslint/config'
import base from '@repo/eslint-config'

export default defineConfig([
    base,
    globalIgnores(['.react-router/']),
    {
        rules: {
            'no-empty-pattern': 'off',
        },
    },
])

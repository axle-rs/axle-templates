import shared from '@repo/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
    extends: [shared],
    rules: {
        'typescript/no-explicit-any': 'off',
        'typescript/no-floating-promises': 'error'
    },
})

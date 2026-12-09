import shared from '@repo/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
    extends: [shared],
    plugins: ['react'],
    rules: {
        'react/rules-of-hooks': 'error',
        'react/only-export-components': [
            'warn',
            {
                allowConstantExport: true
            }
        ]
    },
})

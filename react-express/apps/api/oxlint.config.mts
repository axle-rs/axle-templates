import shared from '@repo/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
    extends: [shared],
    rules: {
        'no-unused-vars': [
            'error',
            {
                args: 'none'
            }
        ]
    },
})

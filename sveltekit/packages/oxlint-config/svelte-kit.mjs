import base from '@repo/oxlint-config'

export default {
    ...base,
    rules: {
        ...base.rules,
        'unicorn/no-empty-file': 'off',
    },
}

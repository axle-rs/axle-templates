import base from '@repo/oxlint-config'

export default {
    ...base,
    rules: {
        ...base.rules,
        'no-empty-pattern': 'off',
    },
}

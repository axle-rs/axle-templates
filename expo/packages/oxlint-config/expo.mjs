import base from '@repo/oxlint-config'

export default {
    ...base,
    rules: {
        ...base.rules,
        'no-unused-vars': ['error', { ignoreRestSiblings: true }],
    },
}

export default {
    plugins: ['eslint', 'typescript', 'unicorn', 'oxc', 'import'],
    categories: { correctness: 'error' },
    env: { browser: true, node: true },
    ignorePatterns: ['**/dist/**', '**/build/**', '**/coverage/**', '**/storybook-static/**'],
}

import { defineConfig } from 'eslint/config'
import typescript from 'typescript-eslint'
import javascript from './javascript.mjs'
import oxlint from './oxlint.mjs'

export default defineConfig([
    javascript,
    { files: ['**/*.{ts,tsx,mts,cts}'], extends: [typescript.configs.recommended] },
    oxlint,
])

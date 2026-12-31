import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    hookTimeout: 30_000,
    root: './',
    include: ['**/*.e2e-spec.ts'],
  },
});

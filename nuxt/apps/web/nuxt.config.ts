const tsConfig = { extends: '@repo/typescript-config/base.json' }

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  typescript: {
    tsConfig,
    nodeTsConfig: tsConfig,
    sharedTsConfig: tsConfig
  },
  nitro: {
    typescript: { tsConfig }
  }
})

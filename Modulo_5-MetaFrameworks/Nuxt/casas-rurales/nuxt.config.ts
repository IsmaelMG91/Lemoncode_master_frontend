// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/main.css'],
  features : {
    inlineStyles: true,
  },
  modules: [
    '@nuxt/image'
  ],
  image: {
    // Configuración global
    domains: ['localhost:3001'],
    quality:80,
    format:['webp'],

    presets: {
      card: {
        modifiers: {
          fit:'cover',
          width: 600,
          height: 450
        }
      }
    }

  },
  runtimeConfig: {
    public: {
      // Public runtime config: exposed to the client bundle.
      siteName:
        process.env.NUXT_PUBLIC_SITE_NAME ?? 'Casas Rurales',
      apiBase: process.env.NUXT_PUBLIC_API_BASE ?? 'http://localhost:3001'
    },
  },
});

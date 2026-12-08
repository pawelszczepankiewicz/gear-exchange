// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  devtools: { enabled: false },
  css: ['~/assets/css/main.scss'],

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "~/assets/css/_mixins.scss" as *;',
        },
      },
    },
  },

  nitro: {
    firebase: {
      gen: 2,
    },
  },

  runtimeConfig: {
    // Values come from .env (see .env.example)
    openAiKey: process.env.NUXT_OPEN_AI_KEY || '',
    public: {
      apiKey: process.env.NUXT_PUBLIC_API_KEY || '',
      authDomain: process.env.NUXT_PUBLIC_AUTH_DOMAIN || '',
      projectId: process.env.NUXT_PUBLIC_PROJECT_ID || '',
      storageBucket: process.env.NUXT_PUBLIC_STORAGE_BUCKET || '',
      messagingSenderId: process.env.NUXT_PUBLIC_MESSAGING_SENDER_ID || '',
      appId: process.env.NUXT_PUBLIC_APP_ID || '',
      measurementId: process.env.NUXT_PUBLIC_MEASUREMENT_ID || '',
      databaseURL: process.env.NUXT_PUBLIC_DATABASE_URL || '',
    },
  },

  app: {
    head: {
      script: [
        {
          src: `https://maps.googleapis.com/maps/api/js?key=${process.env.GOOGLE_MAPS_API_KEY || ''}&loading=async&libraries=places`,
          async: true,
        },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&display=swap',
        },
      ],
    },
  },
  modules: ['@nuxtjs/i18n', '@nuxt/image'],
  i18n: {
    vueI18n: './i18n.config.ts',
    locales: ['pl', 'en'],
    defaultLocale: 'pl',
  },
});

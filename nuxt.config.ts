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
    openaAiKey: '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',
    public: {
      apiKey: 'AIzaSyAOomYI-ScgD-AXVjqo3feZZxF6JCDA9Tw',
      authDomain: 'gearexchange-66033.firebaseapp.com',
      projectId: 'gearexchange-66033',
      storageBucket: 'gearexchange-66033.appspot.com',
      messagingSenderId: '494236881471',
      appId: '1:494236881471:web:13b6b494fb1a718e671e8a',
      measurementId: 'G-4PPSJ95ST5',
      databaseURL:
        'https://gearexchange-66033-default-rtdb.europe-west1.firebasedatabase.app',
    },
  },

  app: {
    head: {
      script: [
        {
          src:
            process.env.NODE_ENV === 'development'
              ? 'https://maps.googleapis.com/maps/api/js?key=AIzaSyD6a01xPTpydiEC-jh_XJb9FIywODdIy_0&loading=async&libraries=places'
              : 'https://maps.googleapis.com/maps/api/js?key=AIzaSyBZ8OobxzBCMD95XwgxZtrIi-C_z2M6Eko&loading=async&libraries=places',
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

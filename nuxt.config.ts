// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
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
    public: {
      apiKey: 'AIzaSyCCdUlNEIxsYnFXSWtuO648PdPZhHhG3Uc',
      authDomain: 'gearexchange-66033.firebaseapp.com',
      projectId: 'gearexchange-66033',
      storageBucket: 'gearexchange-66033.appspot.com',
      messagingSenderId: '494236881471',
      appId: '1:494236881471:web:13b6b494fb1a718e671e8a',
      googleMapsApiKey: 'AIzaSyABrSKzOm-kXRNeUE7M9tftulDW6QFQwJI',
      databaseURL:
        'https://gearexchange-66033-default-rtdb.europe-west1.firebasedatabase.app',
    },
  },
  app: {
    head: {
      script: [
        {
          src: 'https://maps.googleapis.com/maps/api/js?key=AIzaSyABrSKzOm-kXRNeUE7M9tftulDW6QFQwJI&loading=async&libraries=places&callback=initMap',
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
});

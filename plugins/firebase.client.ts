import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getAnalytics } from 'firebase/analytics';
import * as firebaseui from 'firebaseui';
import 'firebaseui/dist/firebaseui.css';

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();

  const firebaseConfig = {
    apiKey: config.public.apiKey,
    authDomain: config.public.authDomain,
    projectId: config.public.projectId,
    storageBucket: config.public.storageBucket,
    messagingSenderId: config.public.messagingSenderId,
    appId: config.public.appId,
    databaseURL: config.public.databaseURL,
    measurementId: config.public.measurementId,
  };

  const app = initializeApp(firebaseConfig);
  const firestore = getFirestore(app);
  const database = getDatabase(app);
  const auth = getAuth(app);
  const analytics = getAnalytics(app);
  const fbui = new firebaseui.auth.AuthUI(getAuth());

  nuxtApp.vueApp.provide('firestore', firestore);
  nuxtApp.provide('firestore', firestore);

  nuxtApp.vueApp.provide('database', database);
  nuxtApp.provide('database', database);

  nuxtApp.vueApp.provide('auth', auth);
  nuxtApp.provide('auth', auth);

  nuxtApp.vueApp.provide('fbui', fbui);
  nuxtApp.provide('fbui', fbui);
});

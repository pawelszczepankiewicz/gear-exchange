import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from "firebase/auth";
import * as firebaseui from "firebaseui";
import "firebaseui/dist/firebaseui.css";

export default defineNuxtPlugin(nuxtApp => {
    // const config = useRuntimeConfig()

    // const firebaseConfig = {
    //     apiKey: config.FB_API_KEY,
    //     authDomain: config.FB_AUTH_DOMAIN,
    //     projectId: config.FB_PROJECT_ID,
    //     storageBucket: config.FB_STORAGE_BUCKET,
    //     messagingSenderId: config.FB_MESSAGING_SENDER_ID,
    //     appId: config.FB_APP_ID,
    // };

    const firebaseConfig = {
        apiKey: "AIzaSyCCdUlNEIxsYnFXSWtuO648PdPZhHhG3Uc",
        authDomain: "gearexchange-66033.firebaseapp.com",
        projectId: "gearexchange-66033",
        storageBucket: "gearexchange-66033.appspot.com",
        messagingSenderId: "494236881471",
        appId: "1:494236881471:web:13b6b494fb1a718e671e8a"
    };

    const app = initializeApp(firebaseConfig)
    const firestore = getFirestore(app)
    const auth = getAuth(app)
    const fbui = new firebaseui.auth.AuthUI(getAuth());

    nuxtApp.vueApp.provide('firestore', firestore)
    nuxtApp.provide('firestore', firestore)

    nuxtApp.vueApp.provide('auth', auth)
    nuxtApp.provide('auth', auth)

    nuxtApp.vueApp.provide('fbui', fbui)
    nuxtApp.provide('fbui', fbui)
})
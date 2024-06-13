<template>
  <div id="firebaseui-auth-container"></div>
  <div>
    <img
      class="powered-image"
      src="/assets/powered-by-google.png"
      alt="Powered by Google"
    />
  </div>
</template>

<script setup>
import { sendEmailVerification } from 'firebase/auth';
import firebase from 'firebase/compat/app';

const { $fbui } = useNuxtApp();

onMounted(() => {
  $fbui.start('#firebaseui-auth-container', {
    callbacks: {
      signInSuccessWithAuthResult: async function (authResult, redirectUrl) {
        // User successfully signed in.
        // Return type determines whether we continue the redirect automatically
        // or whether we leave that to developer to handle.
        await sendEmailVerification(authResult.user);

        return true;
      },
      //   uiShown: function () {
      //     // The widget is rendered.
      //     // Hide the loader.
      //     document.getElementById('loader').style.display = 'none';
      //   },
    },
    signInFlow: 'popup',
    signInOptions: [
      {
        provider: firebase.auth.EmailAuthProvider.PROVIDER_ID,
        customParameters: { locale: 'pl_PL' },
      },
      // firebase.auth.GoogleAuthProvider.PROVIDER_ID,
    ],
    signInSuccessUrl: '/',
    // Terms of service url.
    tosUrl: '/terms',
    // Privacy policy url.
    privacyPolicyUrl: '/privacy',
  });
});
</script>

<style lang="scss" scoped>
.powered-image {
  width: 200px;
}
</style>

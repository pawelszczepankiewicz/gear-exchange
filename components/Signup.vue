<template>
  <div id="firebaseui-auth-container"></div>
</template>

<script setup>
import firebase from 'firebase/compat/app';

const { $fbui, $auth } = useNuxtApp();

const signoutUser = () => {
  signOut($auth);
  console.log('sign out');
};

onMounted(() => {
  $fbui.start('#firebaseui-auth-container', {
    callbacks: {
      signInSuccessWithAuthResult: function (authResult, redirectUrl) {
        // User successfully signed in.
        // Return type determines whether we continue the redirect automatically
        // or whether we leave that to developer to handle.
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
      firebase.auth.EmailAuthProvider.PROVIDER_ID,
      firebase.auth.GoogleAuthProvider.PROVIDER_ID,
    ],
    signInSuccessUrl: '/',
    // Terms of service url.
    //   tosUrl: '<your-tos-url>',
    // Privacy policy url.
    //   privacyPolicyUrl: '<your-privacy-policy-url>'
  });
});
</script>

<template>
  <div v-if="!accepted" class="cookie-banner">
    <p>
      Używając seriwsu wyrażasz zgodę na
      <NuxtLink to="cookies">pliki Cookie</NuxtLink> , które są potrzebne do
      działania Serwisu Muzovo.
    </p>
    <button class="cookie-button" @click="acceptCookies">Akceptuję</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const accepted = ref(false);

// Check if the user has previously accepted cookies
if (localStorage.getItem('cookieConsentMuzovo') === 'true') {
  accepted.value = true;
}

const acceptCookies = () => {
  accepted.value = true;
  localStorage.setItem('cookieConsentMuzovo', 'true');
};
</script>

<style scoped lang="scss">
.cookie-banner {
  position: fixed;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  max-width: 250px;
  background-color: white;
  padding: 10px;
  text-align: center;
  border-radius: 10px;
  -webkit-box-shadow: 0px 5px 24px 0px rgba(66, 68, 90, 1);
  -moz-box-shadow: 0px 5px 24px 0px rgba(66, 68, 90, 1);
  box-shadow: 0px 5px 24px 0px rgba(66, 68, 90, 1);
  font-size: 14px;

  p {
    margin: 5px 10px 10px 10px;
  }
}

.cookie-button {
  @include button-primary;
  padding: 10px;
  font-size: 14px;
}
</style>

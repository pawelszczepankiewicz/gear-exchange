<template>
  <div v-if="!accepted" class="cookie-banner">
    <p>
      {{ $t('cookiePopupStart') }}
      <NuxtLink :to="localePath(cookies)">{{ $t('cookieFiles') }}</NuxtLink
      >{{ $t('cookiePopupEnd') }}
    </p>
    <button class="cookie-button" @click="acceptCookies">
      {{ $t('accept') }}
    </button>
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
  background-color: var(--background-color);
  padding: 10px;
  text-align: center;
  border-radius: 10px;
  -webkit-box-shadow: 0px 5px 24px 0px rgba(66, 68, 90, 1);
  -moz-box-shadow: 0px 5px 24px 0px rgba(66, 68, 90, 1);
  box-shadow: 0px 5px 24px 0px rgba(66, 68, 90, 1);
  font-size: 14px;
  z-index: 999;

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

<template>
  <div class="not-foudnd-page">
    <h1 class="not-foudnd-page-header">{{ $t('pageNotFound') }}</h1>
    <p class="icon-not-found"></p>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Muzovo | Cookies',
  ogTitle: 'Muzovo | Cookies',
  description: 'Platforma wymiany gitar używanych.',
  ogDescription: 'Platforma wymiany gitar używanych.',
  ogImage: '/assets/new-logo.png',
  twitterCard: 'summary_large_image',
});
</script>

<style scoped lang="scss">
.not-foudnd-page {
  height: 100vh;

  &-header {
    text-align: center;
    margin: 50px;
  }
}

.icon-not-found {
  width: 100%;
  height: 80px;
  background-repeat: no-repeat;
  background-position: center;
  background-image: url('@/assets/icons/browser-error-404-icon.svg');
}
</style>

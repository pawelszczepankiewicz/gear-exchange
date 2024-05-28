<template>
  <div class="footer-wrapper">
    <ul class="footer-list">
      <li class="footer-link">
        <NuxtLink :to="localePath('/terms')"
          ><span class="footer-link">{{ $t('termsOfService') }}</span></NuxtLink
        >
      </li>
      <li class="footer-link">
        <NuxtLink :to="localePath('/privacy')"
          ><span class="footer-link">{{ $t('privacyPolicy') }}</span></NuxtLink
        >
      </li>
      <li class="footer-link">
        <NuxtLink :to="localePath('/cookies')"
          ><span class="footer-link">{{ $t('cookiesPolicy') }}</span></NuxtLink
        >
      </li>
      <li class="footer-link">
        <NuxtLink :to="localePath('/luthiers')"
          ><span class="footer-link">{{ $t('findLuthier') }}</span></NuxtLink
        >
      </li>
      <!-- <li class="footer-link">
        <NuxtLink :to="localePath('/help')"><span class="footer-link">{{ $t('help') }}</span></NuxtLink>
      </li> -->
    </ul>
  </div>
</template>

<style scoped lang="scss">
.footer-wrapper {
  padding: 10px 10px 60px 10px;
  background-color: var(--footer-background);
}

.footer-list {
  padding: 0;
  list-style: none;
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.footer-link {
  font-style: italic;
  margin: 5px 0;
  text-decoration: underline;
  cursor: pointer;
  color: var(--text-color);
}
</style>

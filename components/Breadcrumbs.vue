<template>
  <div class="breadcrumbs">
    <NuxtLink :to="localePath('/')">< {{ $t('goBackToList') }}</NuxtLink>
  </div>
</template>

<style scoped lang="scss">
.breadcrumbs {
  margin: 5px 0 10px 5px;
  align-self: flex-start;

  a {
    color: var(--medium-grey);
    font-style: italic;
    font-size: 14px;
    text-decoration: none;
  }
}
</style>

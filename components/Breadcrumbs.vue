<template>
  <div class="breadcrumbs">
    <NuxtLink to="/">< Wróc do listy</NuxtLink>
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

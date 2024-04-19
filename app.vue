<template>
  <header class="site-header">
    <img src="~/assets/logo_200x200.png" alt="My Logo" class="logo" />
    <h1 class="header-title">Gitarovo</h1>
  </header>

  <main class="main-content">
    <FiltersSidebar />
    <ProductsListing />
    <AccountSidebar />
    <MenuButtons />
  </main>
</template>

<script setup lang="ts">
onBeforeMount(async () => {
  const { documents } = await useCollection('filters');
  useState('filters', () => documents.value);
});
</script>

<style lang="scss" scoped>
.site-header {
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 20px 0;
}

.header-title {
  margin: 0;
}

.logo {
  width: 50px; /* Adjust the width as needed */
  height: auto; /* Maintain aspect ratio */
}
</style>

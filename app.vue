<template>
  <header class="site-header">
    <img src="~/assets/logo_200x200.png" alt="My Logo" class="logo" />
    <h1 class="header-title">Gitarovo</h1>
    <h2 class="header-subtitle">Gitary używane</h2>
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
  const sortedDocs = documents.value.sort((a, b) => {
    return a.sortOrder - b.sortOrder;
  });

  useState('filters', () => sortedDocs);
});
</script>

<style lang="scss" scoped>
.site-header {
  text-align: center;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  margin: 20px 0;
}

.header-subtitle {
  flex-basis: 100%;
  margin: 0;
  font-style: italic;
  letter-spacing: 2px;
  font-weight: 400;
  color: var(--light-dark-color);
}

.header-title {
  margin: 0;
}

.logo {
  width: 50px; /* Adjust the width as needed */
  height: auto; /* Maintain aspect ratio */
}
</style>

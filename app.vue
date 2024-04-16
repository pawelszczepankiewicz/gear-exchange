<template>
  <header>
    <h1>Gear Exchange</h1>
  </header>

  <main class="main-content">
    <FiltersSidebar />
    <ProductsListing />
    <AccountSidebar />
    <AccountButton />
    <FiltersButton />
  </main>
</template>

<script setup lang="ts">
import { filtersData } from './data/constantData';
import { sampleProducts } from './data/sampleProducts';

useState('filters', () => filtersData);
useState('products', () => sampleProducts);
</script>

<style>
header {
  text-align: center;
}
</style>

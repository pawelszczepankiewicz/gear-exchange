<template>
  <div>
    <div
      v-if="filteredProducts.length > 0"
      class="listing"
      :key="filteredProducts.id"
    >
      <ProductCard
        v-for="(product, index) in filteredProducts"
        :product="product"
        :seed="index"
      />
    </div>
    <div class="not-found" v-else>Brak wyników!</div>
  </div>
</template>

<script setup lang="ts">
import { collection, getDocs } from 'firebase/firestore';

// local products for dev
// const products = useState('products');
const products = ref([]);
onMounted(async () => {
  const { documents } = await useCollection('guitars');
  products.value = documents.value;
});

const selectedFilters = useState('selectedFilters');

const filteredProducts = computed(() => {
  if (Object.keys(selectedFilters).length === 0) {
    return products.value;
  }

  // Group selected filters by category
  const selectedFiltersByCategory = selectedFilters.value.reduce(
    (acc, filter) => {
      if (!acc[filter.name]) {
        acc[filter.name] = [];
      }
      acc[filter.name].push(filter.selected);
      return acc;
    },
    {}
  );

  // Filter products
  return products.value.filter((product) => {
    return Object.entries(selectedFiltersByCategory).every(
      ([category, values]) => {
        // Check if at least one filter in the product matches the selected filters in the same category
        return values.some((selectedValue) =>
          product.filters.some((productFilter) => {
            return (
              productFilter.name === category &&
              productFilter.selected === selectedValue
            );
          })
        );
      }
    );
  });
});

watch(filteredProducts, (newFilteredProducts, oldFilteredProducts) => {
  console.log('Filtered Products changed');
  // console.log('Old Value:', oldFilteredProducts);
  // console.log('New Value:', newFilteredProducts);
});
</script>

<style>
.listing,
.not-found {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  max-width: 1350px;
  margin: 0 auto 80px auto;
}
</style>

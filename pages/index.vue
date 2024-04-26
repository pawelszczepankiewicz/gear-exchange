<template>
  <div>
    <ProductsListing :products="products" />
  </div>
</template>

<script setup lang="ts">
const products = ref([]);
const filtersCalculated = useState('filtersCalculated');

onMounted(async () => {
  const { documents } = await useProductsCollection('guitars');
  products.value = documents.value;

  if (!filtersCalculated.value) {
    // Add count to filters
    const currentFilters = useState('filters');

    products.value.forEach((product) => {
      const productFilters = product.filters;

      productFilters.forEach((selectedFilter) => {
        // Find the corresponding filter option in the filterOptions array
        const filterOption = currentFilters.value.find(
          (option) => option.name === selectedFilter.name
        );

        if (filterOption) {
          // Increment the count if the selected filter matches the filter option
          const selectedOption = filterOption.options.find(
            (option) => option.name === selectedFilter.selected
          );
          if (selectedOption) {
            if (!selectedOption.hasOwnProperty('count')) {
              selectedOption.count = 1;
            } else {
              selectedOption.count++;
            }
          }
        }
      });
    });
    filtersCalculated.value = true;
  }
});
</script>

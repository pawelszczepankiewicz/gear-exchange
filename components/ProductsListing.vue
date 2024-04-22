<template>
  <div>
    <div
      v-if="filteredProducts.length > 0"
      class="listing"
      :key="filteredProducts.id"
    >
      <ProductCard
        v-for="(product, index) in filteredProducts.slice(0, productsVisible)"
        :product="product"
        :seed="index"
      />
    </div>
    <div class="not-found" v-else-if="(filteredProducts.length = 0)">
      Brak wyników!
    </div>
    <div v-if="showLoader" ref="loader">
      <LoadSpinner class="loader-spinner" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { collection, getDocs } from 'firebase/firestore';

const products = ref([]);
const loader = ref<HTMLElement | null>(null);
const observer = ref(null);
const productsVisible = ref(9);
const showLoader = ref(true);

const loadProducts = async () => {
  const { documents } = await useCollection('guitars');
  products.value = documents.value;
};

const appednMoreProducts = () => {
  console.log('inters');
  productsVisible.value += 9;
  if (productsVisible.value > filteredProducts.value.length) {
    observer.value.disconnect();
    showLoader.value = false;
  } else {
    observer.value.observe(loader.value);
    showLoader.value = true;
  }
};

onMounted(async () => {
  await loadProducts();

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
  useState('filters', () => currentFilters.value);

  const handleIntersection = (entries: IntersectionObserverEntry[]) => {
    const entry = entries[0];
    if (entry.isIntersecting) {
      // Load more products when the loader element is intersecting with the viewport
      appednMoreProducts();
    }
  };

  // Intersection observer instance
  observer.value = new IntersectionObserver(handleIntersection, {
    root: null, // Use the viewport as the root
    rootMargin: '0px',
    threshold: 0.1, // Trigger intersection when 10% of the loader is visible
  });

  if (loader.value) {
    observer.value.observe(loader.value);
  }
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

.loader-spinner {
  margin-bottom: 100px;
}
</style>

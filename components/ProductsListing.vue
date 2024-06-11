<template>
  <div>
    <div class="show-selected-filters">
      <p class="show-selected-filters-text">
        {{ $t('plpChoosenFilters') + ' ' }}<b>{{ selectedFilters.length }}</b>
      </p>
      <p class="show-selected-filters-text">
        {{ $t('plpFoundOffers') + ' ' }} <b>{{ filteredProducts.length }}</b>
      </p>
      <p class="show-selected-filters-text">
        <select
          class="sort-dropdown"
          v-model="selectedSorting"
          id="sortDropdown"
        >
          <option value="createdAt">{{ $t('plpRecent') }}</option>
          <option value="priceAsc">{{ $t('plpCheapest') }}</option>
          <option value="priceDesc">{{ $t('plpHighestPrice') }}</option>
        </select>
      </p>
    </div>
    <div v-if="products.length > 0" class="listing" :key="filteredProducts.id">
      <ProductCard
        v-for="product in filteredProducts.slice(0, productsVisible)"
        :product="product"
        :key="product.id"
      />
      <div class="no-products" v-if="filteredProducts.length == 0">
        {{ $t('plpNoOffers') }}
      </div>
    </div>
    <div class="loading-products" v-if="products.length == 0">
      <LoadSpinner class="loader-spinner" />
    </div>
    <div v-if="showLoader" ref="loader">
      <LoadSpinner class="loader-spinner" />
    </div>
  </div>
</template>

<script setup lang="ts">
const loader = ref<HTMLElement | null>(null);
const observer = ref(null);
const productsVisible = ref(9);
const showLoader = ref(true);
const priceFilter = useState('priceFilter');
const sorting = useState('sortingType');
const selectedSorting = ref('createdAt');

watch(selectedSorting, (newValue) => {
  sorting.value = newValue;
});

const props = defineProps({
  products: {
    type: Object,
    required: true,
  },
});

const products = computed(() => props.products);

const appednMoreProducts = () => {
  productsVisible.value += 9;
  if (productsVisible.value > filteredProducts.value.length) {
    observer.value.disconnect();
    showLoader.value = false;
  } else {
    observer.value.observe(loader.value);
    showLoader.value = true;
  }
};

onMounted(() => {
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
  if (Object.keys(selectedFilters).length === 0 && !priceFilter.value) {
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

  const filteredProducts = products.value
    .filter((product) => {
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
    })
    .filter((product) => {
      if (!(priceFilter.value?.minPrice || priceFilter.value?.maxPrice))
        return product;

      return (
        product.price.amount >= priceFilter.value.minPrice &&
        product.price.amount <= priceFilter.value.maxPrice
      );
    });

  return filteredProducts;
});
</script>

<style lang="scss" scoped>
.listing {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  max-width: 1350px;
  margin: 0 auto 20px auto;
  height: 100%;
  min-height: 100vh;
}

.no-products {
  text-align: center;
  margin: 50px 0;
}

.loading-products {
  height: 80vh;
}

.loader-spinner {
  margin-top: 100px;
  margin-bottom: 100px;
}

.show-selected-filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin: 20px 0 5px 0;
  gap: 5px;

  &-text {
    margin: 0;
    border: 1px solid var(--light-color);
    color: var(--filter-text-color);
    padding: 5px;
    font-size: 12px;
    border-radius: 10px;
    font-style: italic;
    text-align: center;
  }
}

.sort-dropdown {
  border: none;
  margin: 0;
  color: var(--filter-text-color);
  font-size: 12px;
  border-radius: 10px;
  font-style: italic;
  background-color: var(--background-color);
  text-align: center;

  &:focus {
    outline: none;
  }
}
</style>

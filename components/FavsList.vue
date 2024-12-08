<template>
  <div v-if="hasFavs">
    <FavCard v-for="(item, index) in products" :product="item" :key="index" />
  </div>
  <div class="no-favs" v-else>{{ $t('noFavs') }}</div>
</template>

<script setup lang="ts">
const favList = useState('fav'); // Shared state containing product IDs as keys
const products = ref([]); // Array of products
let isFetching = false; // Track whether products are currently being fetched

watch(
  favList,
  async (newFavList, oldFavList) => {
    console.log('Watcher triggered');
    console.log('Old favList:', oldFavList);
    console.log('New favList:', newFavList);
    if (isFetching) return; // Prevent concurrent fetching
    isFetching = true;

    console.log('favList updated:', newFavList);

    // Clear products and prepare to fetch new ones
    products.value = [];
    const productIds = Object.keys(newFavList || {});

    try {
      // Fetch all products for the IDs
      const fetchedProducts = await Promise.all(
        productIds.map((id) =>
          useSingleProduct(id).then((res) => res?.product?.value)
        )
      );

      // Refill the products array with unique items
      products.value = fetchedProducts
        .filter(Boolean)
        .filter((prod) => prod.archived == false); // Remove null/undefined
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      isFetching = false;
    }

    console.log('Updated products:', products.value);
  },
  { immediate: true } // Run on initial load
);

// Check if there are any favorite products
const hasFavs = computed(() => products.value.length > 0);
</script>

<style lang="scss" scoped>
.no-favs {
  text-align: center;
  font-style: italic;
  margin-top: 5px;
}
</style>

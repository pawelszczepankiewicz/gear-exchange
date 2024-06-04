<template>
  <div class="product-details-page">
    <ProductDetails v-if="fetchedProduct" :product="product.product" />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Muzovo | Szczegóły oferty',
  ogTitle: 'Muzovo | Szczegóły oferty',
  description: 'Platforma wymiany gitar używanych.',
  ogDescription: 'Platforma wymiany gitar używanych.',
  ogImage: 'https://www.muzovo.pl/guitars-tw-bg.jpg',
  twitterCard: 'summary_large_image',
});

const route = useRoute();
const router = useRouter();
const product = ref(null);
const error = ref(null);

const fetchProduct = async () => {
  try {
    product.value = await useSingleProduct(route.params.id);
  } catch (error) {
    error.value = error;
  }
};

const fetchedProduct = computed(() => product?.value?.product || null);

onMounted(async () => {
  await fetchProduct();

  if (error.value || !product.value.product) {
    router.push('/');
  }
});
</script>

<style lang="scss" scoped>
.product-details-page {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
</style>

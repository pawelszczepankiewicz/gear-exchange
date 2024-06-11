<template>
  <div class="product-details-page">
    <ProductDetails v-if="fetchedProduct" :product="product.product" />
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const router = useRouter();
const product = ref(null);
const error = ref(null);
const fetchedProduct = computed(() => product?.value?.product || null);

useSeoMeta({
  title: () => `Muzovo | Szczegóły oferty`,
  ogTitle: 'Muzovo | Szczegóły oferty',
  description: 'Kup lub sprzedaj gitarę. Zobacz szczegóły wystawionej oferty.',
  ogDescription:
    'Kup lub sprzedaj gitarę. Zobacz szczegóły wystawionej oferty.',
  ogImage: () =>
    fetchedProduct.value?.images[0]?.url ||
    'https://www.muzovo.pl/guitars-tw-bg.jpg',
  twitterCard: 'summary_large_image',
});

const fetchProduct = async () => {
  try {
    product.value = await useSingleProduct(route.params.id);
  } catch (error) {
    error.value = error;
  }
};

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

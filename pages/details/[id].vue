<template>
  <div class="product-details-page">
    <ProductDetails
      v-if="product"
      :product="product.product"
      :key="product.product.id"
    />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Muzovo | Szczegóły oferty',
  ogTitle: 'Muzovo | Szczegóły oferty',
  description: 'Platforma wymiany gitar używanych.',
  ogDescription: 'Platforma wymiany gitar używanych.',
  ogImage: '/assets/new-logo.png',
  twitterCard: 'summary_large_image',
});

const route = useRoute();
const router = useRouter();
const product = ref();

onMounted(async () => {
  product.value = await useSingleProduct(route.params.id);
  if (!product.value.product) {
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

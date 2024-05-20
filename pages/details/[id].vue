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

<template>
  <div class="product-details-page">
    <ProductDetails v-if="product" :product="product.product" />
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const router = useRouter();
const product = ref();

onMounted(async () => {
  product.value = await useSingleProduct(route.params.id);
  console.log(product.value.product);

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

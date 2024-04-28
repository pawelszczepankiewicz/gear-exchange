<template>
  <div class="image-wrapper">
    <img
      v-if="!product.images?.[0]?.url"
      class="product-image"
      src="/assets//guitar-bg.jpg"
      :alt="product.name"
      loading="lazy"
    />
    <ImagesCarousel
      v-else-if="product.images.length > 1"
      :images-urls="product.images"
    />
    <img
      v-else
      class="product-image"
      :src="product.images[0].url"
      :alt="product.name"
      loading="lazy"
    />
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});
</script>

<style lang="scss" scoped>
.image-wrapper {
  max-height: 1400px;
  overflow: hidden;
}

.product-image {
  width: 100%;
  height: 400px;
  border-radius: 25px;
  object-fit: cover;
}
</style>

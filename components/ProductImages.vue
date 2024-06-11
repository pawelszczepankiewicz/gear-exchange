<template>
  <div class="image-wrapper">
    <NuxtLink v-if="!hasImage" :to="localePath(`/details/${product.id}`)">
      <img
        class="product-image"
        src="/assets/guitar-bg.jpg"
        :alt="product.name"
        loading="lazy"
      />
    </NuxtLink>
    <ImagesCarousel
      v-else-if="product.images.length > 1"
      :images-urls="product.images"
      :product="product"
      :key="product.id"
    />
    <NuxtLink v-else :to="localePath(`/details/${product.id}`)">
      <NuxtImg
        class="product-image"
        :src="product.images[0].url"
        :alt="product.name"
        loading="lazy"
        @click="showSingleImageModal = true"
      />
    </NuxtLink>
    <BasicModal
      v-if="!disableClick && showSingleImageModal"
      :show-buttons="false"
      @cancel="showSingleImageModal = false"
    >
      <NuxtImg
        class="product-image-modal"
        :src="product.images[0].url"
        :alt="product.name"
        loading="lazy"
      />
    </BasicModal>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
  disableClick: {
    type: Boolean,
    default: false,
  },
});

const hasImage = computed(() => {
  return props.product.images?.[0]?.url;
});

console.log(props.product.images?.[0]?.url);

const showSingleImageModal = ref(false);
</script>

<style lang="scss" scoped>
.image-wrapper {
  max-height: 1400px;
  overflow: hidden;
}

.product-image {
  width: 100%;
  height: 400px;
  border-radius: 10px;
  object-fit: cover;
}

.product-image-modal {
  width: 100%;
  border-radius: 50px;
}
</style>

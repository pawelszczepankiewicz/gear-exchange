<template>
  <h2>{{ $t('sellerOtherOffers') }}</h2>
  <div class="user-products">
    <div v-for="product in userProducts" class="user-products-card">
      <NuxtLink :to="localePath(`/details/${product.id}`)">
        <div class="user-products-image">
          <NuxtImg
            v-if="!product.images?.[0]?.url"
            class="product-image"
            src="/assets//guitar-bg.jpg"
            :alt="product.name"
            loading="lazy"
          />
          <NuxtImg
            v-else
            class="product-image"
            :src="product.images[0].url"
            :alt="product.name"
            loading="lazy"
          />
        </div>
      </NuxtLink>
      <ProductTitlePrice :product="product" :show-fav="false" />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  userId: {
    type: String,
  },
});

const userProducts = ref();

const { documents } = await useUserProducts(
  'guitars',
  props.userId,
  'createdAt',
  'desc'
);
userProducts.value = documents.value;
</script>

<style lang="scss" scoped>
.product-image {
  width: 150px;
  height: 150px !important;
  border-radius: 10px;
  object-fit: cover;
  object-position: center;
}

.user-products {
  display: flex;
  gap: 10px;
  overflow: auto;

  &-card {
    width: 150px;
    border: 1px solid var(--light-grey-color);
    border-radius: 10px;
    padding: 10px;
  }

  &-image {
    width: 150px;
    height: 150px;
    border-radius: 10px;
    overflow: hidden;
    margin-bottom: 10px;
  }

  @include style-scrollbar;
}
</style>

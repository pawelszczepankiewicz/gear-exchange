<template>
  <div class="product-title">
    <NuxtLink :to="localePath(`/details/${product.id}`)">{{
      product.name.slice(0, 150)
    }}</NuxtLink>
    <AddToFav
      v-if="showFav && user && user.uid != product.userId"
      :product="product"
    />
    <!-- <div class="product-go-details">
          <NuxtLink :to="localePath(`/details/${product.id}`)">Otwórz</NuxtLink>
        </div> -->
  </div>
  <div class="product-price">
    {{ product.price.amount + getCurrency(product.price.currency) }}
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
  showFav: {
    type: Boolean,
    default: true,
  },
});

const { user } = useUser();
</script>

<style lang="scss" scoped>
.product-price {
  display: inline-block;
  flex-shrink: 100%;
  border-radius: 10px;
  font-weight: 800;
  font-size: 20px;
  color: var(--dark-blue);
  filter: invert(var(--invert-value));
}

.product-title {
  margin: 0 0 5px 0;
  font-size: 20px;
  font-weight: 600;
  word-wrap: break-word;
  position: relative;
  display: flex;
  align-items: center;

  a {
    text-decoration: none;
    color: var(--dark-blue);
    filter: invert(var(--invert-value));
  }
}
</style>

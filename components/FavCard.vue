<template>
  <div v-if="product && !product.archived" class="mini-product-card">
    <NuxtLink :to="localePath(`/details/${product.id}`)" @click="closeSidebar">
      <div class="mini-image-wrapper">
        <NuxtImg
          v-if="product.images?.[0]?.url"
          class="mini-product-image"
          :src="product.images[0].url"
          alt="Guitar"
        />
        <NuxtImg
          v-else
          class="mini-product-image"
          src="/assets/guitar-bg.jpg"
          alt="Guitar"
        />
      </div>
    </NuxtLink>
    <div class="mini-product-description">
      <div class="mini-product-title">
        <NuxtLink
          :to="localePath(`/details/${product.id}`)"
          @click="closeSidebar"
          >{{ product.name }}</NuxtLink
        >
      </div>
      <div class="mini-product-price">
        {{ product.price.amount + getCurrency(product.price.currency) }}
      </div>
    </div>
    <AddToFav class="add-to-fav" :product="product" />
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  productId: {
    type: String,
    required: true,
  },
});

const product = ref(null);

onMounted(async () => {
  const prod = await useSingleProduct(props.productId);
  product.value = prod?.product.value;
});

const closeSidebar = () => {
  const accoutSidebarHidden = useState('accoutSidebarHidden');
  accoutSidebarHidden.value = true;
};
</script>

<style lang="scss" scoped>
.mini-product-card {
  position: relative;
  display: flex;
  color: var(--text-color);
  padding: 5px;
  margin: 10px 0 0 0;
  border-radius: 10px;
  border: 1px solid var(--light-dark-color);
  align-items: center;
}
.mini-image-wrapper {
  width: 50px;
  min-width: 50px;
  margin-right: 10px;
}

.mini-product-image {
  max-width: 100%;
  width: 50px;
  height: 50px;
  border-radius: 10px;
  object-fit: cover;
}

.mini-product-title {
  font-size: 16px;
  font-weight: 600;
  word-wrap: break-word;
  margin: 0 0 5px 0;

  a {
    text-decoration: none;
    color: var(--text-color);
  }
}

.mini-product-price {
  display: inline-block;
  border: 1px solid var(--text-color);
  border-radius: 5px;
  padding: 2px 5px;
  margin-bottom: 10px;
  font-weight: 600;
  font-size: 12px;
}

.add-to-fav {
  margin-right: 5px;
}
</style>

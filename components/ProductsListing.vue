<template>
    <div class="listing">
        <ProductCard v-for="(product, index) in products" :product="product" :seed="index" />
    </div>
</template>

<script setup lang="ts">
const products = useState('products');
</script>

<style>
.listing {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    max-width: 1350px;
    margin: 0 auto 80px auto;
}
</style>
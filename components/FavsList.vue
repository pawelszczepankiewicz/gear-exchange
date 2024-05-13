<template>
  <div v-if="favList">
    <FavCard v-for="(item, key) in favList" :product-id="key" :key="key" />
  </div>
</template>

<script setup lang="ts">
const favList = useState('fav');
</script>

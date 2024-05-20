<template>
  <div v-if="favList">
    <FavCard v-for="(item, key) in favList" :product-id="key" :key="key" />
  </div>
  <div class="no-favs" v-else>{{ $t('noFavs') }}</div>
</template>

<script setup lang="ts">
const favList = useState('fav');
</script>

<style lang="scss" scoped>
.no-favs {
  text-align: center;
  font-style: italic;
  margin-top: 5px;
}
</style>

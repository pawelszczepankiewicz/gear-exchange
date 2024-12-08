<template>
  <p
    v-if="user"
    class="favourite-icon"
    :class="{ 'favourite-icon-active': isFavProduct }"
    @click="addToFav"
  ></p>
</template>

<script setup lang="ts">
const { user } = useUser();

const favList = useState('fav', () => {});

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});

const isFavProduct = computed(() => {
  if (!favList.value) return false;

  const keys = Object.keys(favList.value);
  const isFav = keys.includes(props.product.id);

  return isFav;
});

const addToFav = async () => {
  const { addToFavourites, removeFromFavorites } =
    await useFavouritesCollection();
  if (!isFavProduct.value) {
    await addToFavourites(props.product.id);
  } else {
    await removeFromFavorites(props.product.id);
  }
};
</script>

<style lang="scss" scoped>
.favourite-icon {
  width: 20px;
  height: 20px;
  margin: 0 0 0 auto;
  background-repeat: no-repeat;
  background-position: center;
  background-image: url('@/assets/icons/heart-thin-icon.svg');
  filter: invert(var(--invert-value));
  cursor: pointer;

  &-active {
    background-image: url('@/assets/icons/heart-icon.svg');
    filter: invert(var(--invert-value));
  }
}
</style>

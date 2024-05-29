<template>
  <div>
    <h6 v-if="images.length > 0">{{ $t('existingImages') }}</h6>
    <div v-if="images.length > 0" class="add-images-wrapper">
      <div
        class="added-images-wrapper"
        v-for="(image, index) in images"
        :key="index"
      >
        <img
          class="added-image"
          :key="index"
          :src="image.url"
          width="100"
          height="100"
          alt="Uploaded Image"
          @click="setAsMainImage(index)"
        />
        <button
          class="remove-button"
          type="button"
          @click="removeImage(index)"
        ></button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  existingImages: {
    type: Object,
  },
});

const images = ref([]);

const emits = defineEmits(['images-changed']);

onMounted(() => {
  if (props.existingImages) {
    images.value = props.existingImages.map((img) => {
      return {
        path: img.path,
        url: img.url,
      };
    });
  }
});

const removeImage = (index) => {
  images.value.splice(index, 1);
  emitImages();
};

const setAsMainImage = (index: number) => {
  if (index !== 0) {
    const clickedImage = images.value[index];
    images.value.splice(index, 1);
    images.value.unshift(clickedImage);

    emitImages();
  }
};

const emitImages = () => {
  emits('images-changed', images.value);
};
</script>

<style lang="scss" scoped>
h6 {
  margin: 10px 0 5px 0;
}

.add-images-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.added-images-wrapper {
  position: relative;
}

.added-image {
  border-radius: 10px;
  object-fit: cover;
  position: relative;
  transition: transform 0.2s;

  &:hover {
    transform: scale(105%);
  }
}

.custom-label {
  width: 100px;
  min-width: 100px;
  height: 100px;
  border: 1px solid var(--medium-grey);
  border-radius: 10px;
  cursor: pointer;
  background-image: url('@/assets/icons/plus-round-line-icon.svg');
  filter: invert(var(--invert-value));
  background-size: 30%;
  background-repeat: no-repeat;
  background-position: center;

  &:hover {
    background-color: var(--light-grey-color);
  }
}

.add-image-button {
  display: none;
}

.remove-button {
  background-image: url('@/assets/icons/close-line-icon.svg');
  width: 20px;
  height: 20px;
  position: absolute;
  bottom: 5px;
  left: 3px;
  background-color: transparent;
  border: none;
  background-repeat: no-repeat;
  background-position: center;
  background-size: 90%;
  cursor: pointer;
}
</style>

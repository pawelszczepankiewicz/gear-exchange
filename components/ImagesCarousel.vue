<template>
  <div class="carousel">
    <NuxtLink :to="localePath(`/details/${product.id}`)">
      <div class="inner" ref="inner" :style="innerStyles">
        <div class="card" v-for="(image, index) in imagesUrls" :key="image.url">
          <img
            class="product-image-carousel"
            :src="image.url"
            @click="openImageModal(index)"
            loading="lazy"
          />
        </div>
      </div>
    </NuxtLink>
    <button class="previous-button" @click="prev"></button>
    <button class="next-button" @click="next"></button>
    <BasicModal
      v-if="showImageModal"
      :show-buttons="false"
      @cancel="showImageModal = false"
    >
      <img
        ref="modalImageRef"
        class="image-in-modal"
        :src="modalImage.url"
        loading="lazy"
        @click="nextImage"
      />
      <p @click="nextImage" class="click-next-text">{{ $t('clickForNext') }}</p>
    </BasicModal>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  imagesUrls: {
    type: Array,
  },
  product: {
    type: Object,
    required: true,
  },
});

let innerStyles = ref({});
let step = ref('');
let transitioning = ref(false);
let showImageModal = ref(false);
let modalImage = ref();
let inner = ref();
const modalImageRef = ref();

const currentIndex = ref(0);

const openImageModal = (index) => {
  currentIndex.value = index;
  modalImage.value = props.imagesUrls[currentIndex.value];
  showImageModal.value = true;
};

const nextImage = () => {
  if (currentIndex.value < props.imagesUrls?.length - 1) {
    currentIndex.value++;
  } else {
    currentIndex.value = 0;
  }

  modalImage.value = props.imagesUrls[currentIndex.value];
};

const setStep = async () => {
  const innerWidth = inner.value.scrollWidth;
  const totalCards = props.imagesUrls.length;
  step.value = `${innerWidth / totalCards}px`;
};

const next = () => {
  if (transitioning.value) return;

  transitioning.value = true;

  moveLeft();

  afterTransition(() => {
    const card = props.imagesUrls.shift();
    props.imagesUrls.push(card);
    resetTranslate();
    transitioning.value = false;
  });
};

const prev = () => {
  if (transitioning.value) return;

  transitioning.value = true;

  moveRight();

  afterTransition(() => {
    const card = props.imagesUrls.pop();
    props.imagesUrls.unshift(card);
    resetTranslate();
    transitioning.value = false;
  });
};

const moveLeft = () => {
  innerStyles.value = {
    transform: `translateX(-${step.value})
                    translateX(-${step.value})`,
  };
};

const moveRight = () => {
  innerStyles.value = {
    transform: `translateX(${step.value})
                    translateX(-${step.value})`,
  };
};

const afterTransition = (callback) => {
  const listener = () => {
    callback();
    inner.value.removeEventListener('transitionend', listener);
  };
  inner.value.addEventListener('transitionend', listener);
};

const resetTranslate = () => {
  innerStyles.value = {
    transition: 'none',
    transform: `translateX(-${step.value})`,
  };
};

onMounted(() => {
  setStep();
  innerStyles.value = {
    transition: 'none',
    transform: `translateX(0)`,
  };
});
</script>

<style lang="scss" scoped>
.carousel {
  width: 100%;
  overflow: hidden;
  position: relative;
}

.inner {
  transition: transform 0.5s;
  white-space: nowrap;
}

.card {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 25px;
}

.product-image-carousel {
  height: 400px;
  width: 100%;
  border-radius: 25px;
  object-fit: cover;
}

.previous-button {
  position: absolute;
  width: 100px;
  height: 100px;
  background-color: transparent;
  border: none;
  border-radius: 50%;
  background-image: url('@/assets/icons/angle-circle-left-icon.svg');
  background-size: 50px;
  background-repeat: no-repeat;
  background-position: center;
  left: 10px;
  bottom: 10px;
  cursor: pointer;
  z-index: 2;
  filter: invert(1) drop-shadow(3px 3px 2px rgba(0, 0, 0, 1));
}

.next-button {
  position: absolute;
  width: 100px;
  height: 100px;
  background-color: transparent;
  border: none;
  border-radius: 50%;
  background-image: url('@/assets/icons/angle-circle-right-icon.svg');
  background-size: 50px;
  background-repeat: no-repeat;
  background-position: center;
  right: 10px;
  bottom: 10px;
  cursor: pointer;
  z-index: 2;
  filter: invert(1) drop-shadow(3px 3px 2px rgba(0, 0, 0, 1));
}

.image-in-modal {
  width: 100%;
  border-radius: 50px;
}

.click-next-text {
  position: absolute;
  bottom: 20px;
  text-shadow: 1px 1px 4px #000000;
  color: var(--light-color);
}
</style>

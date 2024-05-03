<template>
  <div class="carousel">
    <NuxtLink :to="`/details/${product.id}`">
      <div class="inner" ref="inner" :style="innerStyles">
        <div class="card" v-for="image in imagesUrls" :key="image.url">
          <img
            class="product-image-carousel"
            :src="image.url"
            @click="openImageModal(image.url)"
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
      <img class="image-in-modal" :src="modalImageUrl" loading="lazy" />
    </BasicModal>
  </div>
</template>

<script>
export default {
  props: {
    imagesUrls: {
      type: Array,
    },
    product: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      innerStyles: {},
      step: '',
      transitioning: false,
      showImageModal: false,
      modalImageUrl: '',
    };
  },
  mounted() {
    this.setStep();
    this.resetTranslate();
  },
  methods: {
    openImageModal(url) {
      this.modalImageUrl = url;
      this.showImageModal = true;
    },
    setStep() {
      //workaround
      setTimeout(() => {
        const innerWidth = this.$refs.inner.scrollWidth;
        const totalCards = this.imagesUrls.length;
        this.step = `${innerWidth / totalCards}px`;
        console.log(this.product.name, this.imagesUrls);
      }, 1000);
    },
    next() {
      if (this.transitioning) return;

      this.transitioning = true;

      this.moveLeft();

      this.afterTransition(() => {
        const card = this.imagesUrls.shift();
        this.imagesUrls.push(card);
        this.resetTranslate();
        this.transitioning = false;
      });
    },
    prev() {
      if (this.transitioning) return;

      this.transitioning = true;

      this.moveRight();

      this.afterTransition(() => {
        const card = this.imagesUrls.pop();
        this.imagesUrls.unshift(card);
        this.resetTranslate();
        this.transitioning = false;
      });
    },
    moveLeft() {
      this.innerStyles = {
        transform: `translateX(-${this.step})
                    translateX(-${this.step})`,
      };
    },
    moveRight() {
      this.innerStyles = {
        transform: `translateX(${this.step})
                    translateX(-${this.step})`,
      };
    },
    afterTransition(callback) {
      const listener = () => {
        callback();
        this.$refs.inner.removeEventListener('transitionend', listener);
      };
      this.$refs.inner.addEventListener('transitionend', listener);
    },
    resetTranslate() {
      this.innerStyles = {
        transition: 'none',
        transform: `translateX(-${this.step})`,
      };
    },
  },
};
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
}
</style>

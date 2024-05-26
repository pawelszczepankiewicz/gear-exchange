<template>
  <p class="product-specs-description" v-if="!descriptionExpanded">
    {{ shortDescription + ' '
    }}<span class="product-specs-more" @click="descriptionExpanded = true">
      {{ $t('more') }}
    </span>
  </p>
  <p class="product-specs-description" v-else="descriptionExpanded">
    {{ product.description }}
  </p>
</template>

<script setup lang="ts">
const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});

const shortDescription = ref(props.product.description.slice(0, 100) + '...');
const descriptionExpanded = ref(false);

if (props.product.description.length < 100) {
  descriptionExpanded.value = true;
}
</script>

<style lang="scss" scoped>
.product-specs {
  &-description {
    margin: 15px 0 20px 0;
  }

  &-more {
    font-style: italic;
    color: var(--medium-grey);
    text-decoration: underline;
  }
}
</style>

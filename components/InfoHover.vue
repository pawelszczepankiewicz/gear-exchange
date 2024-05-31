<template>
  <p class="tooltip">
    <span class="tooltiptext">{{
      currentFilterDescription?.description[locale]
    }}</span>
  </p>
</template>

<script setup lang="ts">
import { filtersConstantData } from '~/data/constantData';

const { locale } = useI18n();

const props = defineProps({
  filter: {
    type: Object,
    required: true,
  },
});

const currentFilterDescription = filtersConstantData.find(
  (infoObject) => infoObject.name == props.filter.name
);
</script>

<style lang="scss" scoped>
.tooltip {
  position: relative;
  display: inline-block;
  background-image: url('@/assets/icons/info-circle-line-icon.svg');
  filter: invert(var(--invert-value));
  background-repeat: no-repeat;
  width: 15px;
  min-width: 15px;
  height: 15px;
  margin: 0 3px 0 auto;
}

.tooltip .tooltiptext {
  visibility: hidden;
  position: absolute;
  top: 0px;
  right: 105%;
  z-index: 1;
  width: 210px;
  background-color: black;
  color: var(--light-color);
  text-align: center;
  padding: 5px;
  border-radius: 5px;
  font-size: 12px;
}

.tooltip:hover .tooltiptext {
  visibility: visible;
}
</style>

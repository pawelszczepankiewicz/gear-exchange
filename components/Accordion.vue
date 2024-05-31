<template>
  <div>
    <button
      :class="[
        'accordion',
        { 'accordion-active': isActive ? accordionHidden : !accordionHidden },
        { 'text-center': isTextCenter },
      ]"
      @click="toggleAccordion"
    >
      <h3 class="fil-label">
        {{ accordionLabel }}
      </h3>
      <p
        class="accordion-chevron"
        :class="[
          { 'chevron-active': isActive ? accordionHidden : !accordionHidden },
        ]"
      ></p>
      <span v-if="counter" class="fil-counter"> ({{ counter }})</span>
    </button>
    <div
      :class="[
        'panel',
        { 'panel-open': isActive ? accordionHidden : !accordionHidden },
      ]"
    >
      <slot></slot>
      <div v-if="showFold" class="close-filter-side">
        <p class="close-filter-side-text" @click="toggleAccordion">
          {{ $t('foldFilters') }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  label: {
    type: String,
    required: true,
  },
  counter: {
    type: Number,
  },
  isActive: {
    type: Boolean,
    default: false,
  },
  isTextCenter: {
    default: false,
  },
  showFold: {
    type: Boolean,
    deafult: false,
  },
  showChevron: {
    type: Boolean,
    deafult: false,
  },
});

const accordionHidden = ref(true);

const accordionLabel = computed(() => props.label);

const toggleAccordion = () => {
  accordionHidden.value = !accordionHidden.value;
};

const { label } = props;
</script>

<style lang="scss">
.accordion {
  background-color: var(--background-color);
  color: var(--text-color);
  border-radius: 10px;
  cursor: pointer;
  padding: 0 18px;
  width: 100%;
  text-align: left;
  border: 1px solid var(--light-dark-color);
  position: relative;
}

.accordion-active,
.accordion:hover {
  background-color: var(--hover-color);
}

.text-center {
  text-align: center;
}

.panel {
  margin: 0 10px 5px 10px;
  padding: 0;
  background-color: var(--background-color);
  border-radius: 10px;
  display: block;
  overflow: hidden;
  text-align: left;
  max-height: 0;
  transition: max-height 0.3s cubic-bezier(0, 1, 0, 1);
  position: relative;
}

.panel-open {
  max-height: 3000px;
  transition: max-height 0.3s ease-in-out;
}

.fil-label {
  display: inline-block;
}

.fil-counter {
  font-size: 14px;
  font-style: italic;
  font-weight: 600;
  color: var(--medium-grey);
}

.close-filter-side {
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  display: flex;
  flex-direction: column-reverse;
  overflow-y: auto;

  &-text {
    font-size: 14px;
    border: 1px solid var(--medium-grey);
    border-radius: 5px;
    color: var(--text-color);
    padding: 5px;
    margin: 0 0 10px 0;
    cursor: pointer;
  }
}

.accordion-chevron {
  position: absolute;
  top: 6px;
  right: 10px;
  width: 15px;
  height: 15px;
  background-image: url('@/assets/icons/line-angle-down-icon.svg');
  filter: invert(var(--invert-value));
  background-repeat: no-repeat;
  transition: all 0.2s;
}

.chevron-active {
  transform: rotate(180deg);
  top: 0;
}
</style>

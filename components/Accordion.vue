<template>
  <button
    :class="['accordion', { 'accordion-active': !accordionHidden }]"
    @click="toggleAccordion"
  >
    <h3>{{ label }}</h3>
  </button>
  <div :class="['panel', { 'panel-open': !accordionHidden }]">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps({
  label: {
    type: String,
    required: true,
  },
});

const accordionHidden = ref(true);

const toggleAccordion = () => {
  accordionHidden.value = !accordionHidden.value;
};

const { label } = props;
</script>

<style>
.accordion {
  background-color: white;
  color: var(--dark-color);
  border-radius: 10px;
  cursor: pointer;
  margin: 5px;
  padding: 0 18px;
  width: 95%;
  text-align: left;
  border: 1px solid var(--light-dark-color);
}

.accordion-active,
.accordion:hover {
  background-color: var(--light-color);
}

.panel {
  margin: 0 10px 5px 10px;
  padding: 0;
  background-color: white;
  border-radius: 10px;
  display: block;
  overflow: hidden;
  text-align: left;
  max-height: 0;
  transition: max-height 0.3s cubic-bezier(0, 1, 0, 1);
}

.panel-open {
  max-height: 2000px;
  transition: max-height 0.3s ease-in-out;
}
</style>

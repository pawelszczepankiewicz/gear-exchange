<template>
    <button :class="['accordion', { 'accordion-active': accordionHidden }]" @click="toggleAccordion">
        <h3>{{ label }}</h3>
    </button>
    <div :class="['panel', { 'panel-hidden': accordionHidden }]">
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

const accordionHidden = ref(false);

const toggleAccordion = () => {
    accordionHidden.value = !accordionHidden.value;
};

const { label } = props;
</script>

<style>
.accordion {
    background-color: var(--light-grey-color);
    color: var(--dark-color);
    border-radius: 10px;
    cursor: pointer;
    margin: 5px;
    padding: 0 18px;
    width: 95%;
    text-align: left;
    border: none;
}

.accordion-active,
.accordion:hover {
    background-color: #ccc;
}

.panel {
    padding: 0 18px;
    background-color: white;
    display: none;
    overflow: hidden;
    text-align: left;
}

.panel-hidden {
    display: block;
}
</style>

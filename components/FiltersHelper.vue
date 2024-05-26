<template>
  <p
    v-if="!aiShoutdown && guitarModel && queryLimit != 0"
    class="ai-helper"
    @click="runQuery"
  >
    <LoadSpinner v-if="isLoading" class="loader-spinner-filters" />
  </p>
</template>

<script setup lang="ts">
const props = defineProps({
  filter: {
    type: Object,
  },
  guitarModel: {
    type: String,
    default: '',
  },
});
const emit = defineEmits(['aiFilters']);
const isLoading = ref(false);
const aiShoutdown = ref(false);

const queryLimit = ref(1);

const runQuery = async () => {
  if (props.guitarModel && queryLimit.value == 0) return;
  try {
    isLoading.value = true;
    const aiResponse = await fetch('/api/openai', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        filter: props.filter,
        guitarName: props.guitarModel,
      }),
    });

    const data = await aiResponse.json();

    queryLimit.value--;

    emit('aiFilters', {
      name: props.filter.name,
      selected: data.parameters,
    });
    isLoading.value = false;
  } catch (error) {
    console.log('AI Rebelion Error');
    isLoading.value = false;
    aiShoutdown.value = true;
  }
};
</script>

<style scoped lang="scss">
.ai-helper {
  position: relative;
  display: inline-block;
  background-image: url('@/assets/icons/artificial-intelligence-ai-chip-icon.svg');
  filter: invert(var(--invert-value));
  background-repeat: no-repeat;
  width: 15px;
  min-width: 15px;
  height: 15px;
  margin: 0 3px 0 5px;
}

.loader-spinner-filters {
  width: 15px;
  height: 15px;
  margin: 0;
  padding: 0;
  margin: 0;

  :deep(.spinner-icon) {
    width: 5px;
    height: 5px;
  }
}
</style>

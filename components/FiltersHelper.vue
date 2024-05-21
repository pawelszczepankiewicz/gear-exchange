<template>
  <p
    v-if="guitarModel && queryLimit != 0"
    class="ai-helper"
    @click="runQuery"
  ></p>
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

const queryLimit = ref(1);

const runQuery = async () => {
  if (props.guitarModel && queryLimit.value == 0) return;
  try {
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
  } catch (error) {
    console.log('AI Rebelion Error');
  }
};
</script>

<style scoped lang="scss">
.ai-helper {
  position: relative;
  display: inline-block;
  background-image: url('@/assets/icons/artificial-intelligence-ai-chip-icon.svg');
  background-repeat: no-repeat;
  width: 15px;
  min-width: 15px;
  height: 15px;
  margin: 0 3px 0 5px;
}
</style>

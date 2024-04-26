<template>
  <p v-if="count != 0" class="chat-counter">
    {{ count }}
  </p>
</template>

<script setup lang="ts">
const props = defineProps({
  count: {
    type: Number,
  },
});
</script>

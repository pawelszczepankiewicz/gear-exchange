<template>
  <div>
    <p v-if="user" class="filter-missing">
      <slot></slot>
      <span
        @click="isSuggestionModalOpened = true"
        class="filter-missing-link"
        >{{ $t('letUsKnow') }}</span
      >
    </p>
    <BasicModal
      v-if="isSuggestionModalOpened"
      :show-buttons="false"
      @cancel="isSuggestionModalOpened = false"
      :modal-title="modalTitle"
    >
      <SuggestionBox @close="isSuggestionModalOpened = false" />
    </BasicModal>
  </div>
</template>

<script setup lang="ts">
const { user } = useUser();
const isSuggestionModalOpened = ref(false);

const props = defineProps({
  modalTitle: {
    type: String,
  },
});
</script>

<style scoped lang="scss">
.filter-missing {
  text-align: center;
  font-style: italic;

  &-link {
    text-decoration: underline;
    cursor: pointer;
  }
}
</style>

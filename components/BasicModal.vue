<template>
  <Teleport to="body">
    <div class="modal" @click.self="$emit('cancel')">
      <div class="modal-content">
        <CloseButton class="close-button" @click="$emit('cancel')" />
        <h2 v-if="modalTitle" class="modal-title">{{ modalTitle }}</h2>
        <slot></slot>
        <div v-if="showButtons" class="modal-actions">
          <button class="modal-button" @click="$emit('confirm')">
            {{ $t('modalConfirm') }}
          </button>
          <button class="modal-button" @click="$emit('cancel')">
            {{ $t('modalCancel') }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
const props = defineProps({
  modalTitle: {
    default: '',
  },
  showButtons: {
    default: true,
  },
});
const emit = defineEmits(['confirm', 'cancel']);
</script>

<style lang="scss" scoped>
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5); /* Semi-transparent background */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 7;
}

.modal-title {
  margin: 0 20px 10px 20px;
  text-align: center;
}

.modal-content {
  position: relative;
  background-color: var(--background-color);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  margin: 10px;
  border-radius: 8px;
  max-width: 1300px;
  max-height: 90%;
  overflow-y: auto;

  @include hide-scrollbar;

  @include for-tablet() {
    bottom: auto;
    max-height: 90%;
  }
}

.modal-actions {
  display: flex;
  width: 100%;
  justify-content: space-around;
  margin-top: 20px;
}

.modal-button {
  @include button-primary;
  padding: 10px 15px;
}

.close-button {
  position: absolute;
  right: 10px;
  top: 0;
  border-radius: 50%;
}
</style>

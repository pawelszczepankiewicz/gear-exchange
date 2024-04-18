<template>
  <div>
    <button class="modal-button" @click="openAddItemModal">
      <h3>{{ buttonText }}</h3>
    </button>
    <Teleport to="body">
      <div v-if="addItemModalState" class="backdrop"></div>
      <div v-if="addItemModalState" class="modal">
        <h3 class="modal-title">{{ title }}</h3>
        <CloseButton class="close-button" @click="closeAddItemModal" />
        <slot></slot>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  buttonText: string;
}>();

const { addItemModalState, openAddItemModal, closeAddItemModal } = useUiState();
</script>

<style lang="scss" scoped>
.modal-button {
  background-color: white;
  color: var(--dark-color);
  border: 1px solid var(--light-dark-color);
  border-radius: 10px;
  cursor: pointer;
  margin: 5px;
  padding: 0 18px;
  width: 95%;
  text-align: left;
}

.modal-button:hover {
  background-color: var(--light-color);
}

.backdrop {
  position: fixed;
  z-index: 998;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(3px);
}

.modal {
  position: fixed;
  z-index: 999;
  top: 10px;
  left: 10px;
  right: 10px;
  max-width: 1000px;
  background-color: var(--light-color);
  padding: 10px;
  border-radius: 10px;

  @include for-desktop() {
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
}

.modal-title {
  margin: 5px 0 20px 0;
  text-align: center;
}

.close-button {
  position: absolute;
  right: 10px;
  top: 10px;
}
</style>

<template>
  <div>
    <button class="modal-button" @click="togglenAddItemModal">
      <h3>{{ buttonText }}</h3>
      <p class="add-plus"></p>
    </button>
    <Teleport to="body">
      <div v-if="addItemModalVisible" class="backdrop"></div>
      <div v-if="addItemModalVisible" class="modal">
        <h3 class="modal-title">{{ title }}</h3>
        <CloseButton class="close-button" @click="togglenAddItemModal" />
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

const togglenAddItemModal = () => {
  addItemModalVisible.value = !addItemModalVisible.value;
};

const addItemModalVisible = useState('addItemModalVisible', () => false);
</script>

<style lang="scss" scoped>
.modal-button {
  background-color: var(--background-color);
  color: var(--text-color);
  border: 1px solid var(--light-dark-color);
  border-radius: 10px;
  cursor: pointer;
  margin: 5px 0;
  padding: 0 18px;
  width: 100%;
  text-align: left;
  position: relative;
}

.modal-button:hover {
  background-color: var(--hover-color);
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
  bottom: 10px;
  max-width: 1300px;
  background-color: var(--background-color);
  padding: 10px;
  border-radius: 10px;
  overflow-y: auto;

  @include hide-scrollbar;

  @include for-desktop() {
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    max-height: 90%;
  }

  @include for-tablet() {
    bottom: auto;
    max-height: 90%;
  }
}

.modal-title {
  margin: 5px 0 20px 0;
  text-align: center;
}

.close-button {
  position: absolute;
  right: 20px;
  top: 0;
}

.add-plus {
  position: absolute;
  top: 4px;
  right: 10px;
  width: 15px;
  height: 15px;
  background-image: url('@/assets/icons/plus-line-icon.svg');
  filter: invert(var(--invert-value));
  background-repeat: no-repeat;
}
</style>

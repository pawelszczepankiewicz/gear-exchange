<template>
  <div v-if="isVisible" class="toast-message">{{ currentToast }}</div>
</template>

<script setup lang="ts">
const toastMessages = useState('toastMessages', () => []);
const isVisible = ref(false);
const currentToast = ref('');

watch(toastMessages.value, (newValue) => {
  if (newValue.length > 0 && !isVisible.value) {
    currentToast.value = newValue[0];
    isVisible.value = true;

    setTimeout(() => {
      isVisible.value = false;
      toastMessages.value.shift();
    }, 3000);
  }
});
</script>

<style scoped lang="scss">
.toast-message {
  position: fixed;
  bottom: 70px;
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--background-color);
  border: 1px solid var(--button-border);
  padding: 10px;
  border-radius: 10px;
  z-index: 999;
}

.toast-message-enter-active,
.toast-message-leave-active {
  transition: opacity 0.5s;
}

.toast-message-enter,
.toast-message-leave-to {
  opacity: 0;
}
</style>

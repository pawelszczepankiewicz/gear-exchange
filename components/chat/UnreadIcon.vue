<template>
  <div
    v-if="!isChatboxOpen"
    @click="openMessages"
    class="unread-messages-global"
  >
    <span
      v-if="globalUnreadMessages > 0"
      class="unread-messages-global-counter"
      >{{ globalUnreadMessages }}</span
    >
    <Transition>
      <div v-show="isChatPopupOpen" class="chat-pop-up">
        <CloseButton
          class="chatPopupClose"
          @click.stop="isChatPopupOpen = false"
        />
        <ChatIcon v-if="user"></ChatIcon>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
const { user } = useUser();
const globalUnreadMessages = useState('globalUnreadMessages');
const isChatboxOpen = useState('isChatboxOpen');

const isChatPopupOpen = ref(false);

const openMessages = () => {
  isChatPopupOpen.value = !isChatPopupOpen.value;
};
</script>

<style lang="scss" scoped>
.unread-messages-global {
  position: fixed;
  right: 20px;
  bottom: 70px;
  z-index: 6;
  width: 50px;
  height: 50px;
  background-color: var(--button-background);
  border-radius: 50%;
  border: 1px solid var(--button-border);
  background-image: url('@/assets/icons/speech-bubble-icon.svg');
  filter: invert(var(--invert-value));
  background-size: 70%;
  background-repeat: no-repeat;
  background-position: center;

  &-counter {
    position: absolute;
    margin: 0;
    padding: 1px;
    right: 5px;
    top: 5px;
    width: 17px;
    height: 17px;
    background-color: var(--warning-color);
    outline: 2px solid var(--background-color);
    color: var(--background-color);
    font-size: 14px;
    border-radius: 50%;
    font-weight: 600;
    text-align: center;
  }
}

.chat-pop-up {
  position: fixed;
  background-color: var(--background-color);
  filter: invert(var(--invert-value));
  right: 5px;
  bottom: 60px;
  z-index: 6;
  max-width: 85vw;
  max-height: 400px;
  border: 1px solid var(--light-dark-color);
  border-radius: 10px;
  padding: 10px;
  overflow-y: auto;

  @include hide-scrollbar;

  @include for-tablet() {
    right: 20px;
    bottom: 70px;
  }

  @include for-desktop() {
    right: 20px;
    bottom: 70px;
  }
}

.chatPopupClose {
  position: absolute;
  width: 15px;
  height: 15px;
  right: 10px;
  top: -5px;
}

.v-enter-active,
.v-leave-active {
  transition: all 0.2s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
  transform: scale(0.1);
  transform-origin: bottom right;
}
</style>

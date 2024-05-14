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
  </div>
</template>

<script setup lang="ts">
const globalUnreadMessages = useState('globalUnreadMessages');
const accoutSidebarHidden = useState('accoutSidebarHidden');
const isChatboxOpen = useState('isChatboxOpen');

const openMessages = () => {
  accoutSidebarHidden.value = !accoutSidebarHidden.value;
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
  background-color: white;
  border-radius: 50%;
  border: 1px solid var(--light-dark-color);
  background-image: url('@/assets/icons/speech-bubble-icon.svg');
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
    background-color: red;
    outline: 2px solid white;
    color: white;
    font-size: 14px;
    border-radius: 50%;
    font-weight: 600;
    text-align: center;
  }
}
</style>

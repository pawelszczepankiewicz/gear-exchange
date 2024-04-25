<template>
  <div class="unread-messages-global-icon">
    {{ globalUnreadMessages }}
  </div>
</template>

<script setup lang="ts">
const globalUnreadMessages = useState('globalUnreadMessages', () => 0);
</script>

<style lang="scss" scoped>
.unread-messages-global-icon {
  position: fixed;
  right: 50px;
  bottom: 50px;
  z-index: 9;
}
</style>

<template>
  <div class="message">
    <div
      class="flex-message"
      :class="sender ? 'my-flex-message' : 'other-flex-message'"
    >
      <div class="message-wrapper">
        <p class="chat-username">{{ chatName }}</p>
        <div :class="sender ? 'my-message' : 'other-message'">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  photoUrl: { type: String, default: '' },
  user: { type: String, default: '' },
  sender: { type: Boolean, default: false },
});

const chatName = computed(() => {
  return (
    props.user?.substring(0, props.user.indexOf(' ')) || props.user || 'Anon'
  );
});
</script>

<style lang="scss" scoped>
.chat-username {
  margin: 0;
  padding: 0 5px;
  color: var(--medium-grey);
  font-size: 12px;
  text-overflow: ellipsis;
}
.flex-message {
  align-items: center;
}

.my-message {
  border-radius: 10px;
  max-width: 300px;
  display: inline-block;
  background-color: var(--my-chat-message-color);
  border: 1px solid var(--medium-grey);
  margin: 5px;
  padding: 5px;
  word-wrap: break-word;
}

.my-flex-message {
  justify-content: flex-end;
  margin-left: 5px;
}

.other-message {
  border-radius: 10px;
  display: inline-block;
  max-width: 300px;
  background-color: var(--other-chat-message-color);
  border: 1px solid var(--medium-grey);
  margin: 5px;
  padding: 5px;
  word-wrap: break-word;
}

.other-flex-message {
  margin-left: 5px;
}

.flex-message {
  display: flex;
}
</style>

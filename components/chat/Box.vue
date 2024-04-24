<template>
  <div v-if="isChatboxOpen" class="chat-box">
    <span class="close-chat-button" @click="isChatboxOpen = false"></span>
    <div v-if="messagesLoaded" class="chat-messages">
      <ChatMessage
        v-for="({ text, username, userId }, id) in messages"
        :key="id"
        photo-url=""
        :user="username"
        :sender="userId === user?.uid"
      >
        {{ text }}
      </ChatMessage>
      <div ref="bottom"></div>
    </div>

    <div class="bottom">
      <div class="container-sm">
        <form class="message-form" v-if="user" @submit.prevent="send">
          <input
            class="message-input"
            v-model="message"
            placeholder="Napisz..."
            required
          />
          <button class="message-send-button" type="submit"></button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  userId: {
    type: String,
    required: true,
  },
});

const { user } = useUser();
const { messages, sendMessage, messagesLoaded } = useChat(props.userId);

const isChatboxOpen = useState('isChatboxOpen');

const bottom = ref(null);
const message = ref('');

onMounted(() => {
  nextTick(() => {
    bottom.value?.scrollIntoView({ behavior: 'smooth' });
  });
});

watch(
  messages,
  () => {
    nextTick(() => {
      bottom.value?.scrollIntoView({ behavior: 'smooth' });
    });
  },
  { deep: true }
);

const send = () => {
  sendMessage(message.value);
  message.value = '';
};
</script>

<style lang="scss" scoped>
.chat-box {
  position: fixed;
  bottom: 70px;
  right: 15px;
  width: 90%;
  max-width: 360px;
  height: 400px;
  display: flex;
  flex-direction: column;
  background-color: white;
  border: 1px solid var(--medium-grey);
  border-radius: 10px;
  -webkit-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  -moz-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  z-index: 9;
}

.close-chat-button {
  position: absolute;
  left: 8px;
  top: 8px;
  width: 15px;
  height: 15px;
  background-color: white;
  border-radius: 50%;
  background-image: url('@/assets/icons/close-line-icon.svg');
  background-repeat: no-repeat;
  background-position: center;
}

.chat-messages {
  @include hide-scrollbar;
  overflow: auto;
  flex-grow: 1;
  padding: 0 5px;
}

.message-form {
  display: flex;
  border-radius: 10px;
  border-top: 1px solid var(--light-dark-color);
}

.message-input {
  padding: 10px 0;
  border: none;
  border-radius: 10px;
  padding: 5px;
  flex-grow: 1;

  &:focus {
    outline: 1px solid var(--medium-grey);
  }
}

.message-send-button {
  width: 40px;
  height: 40px;
  background-color: transparent;
  border: none;
  background-image: url('@/assets/icons/sent-icon.svg');
  background-repeat: no-repeat;
  background-position: center;
  background-size: 50%;
  filter: opacity(60%);
}
</style>

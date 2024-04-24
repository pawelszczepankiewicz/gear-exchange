<template>
  <div class="chat-icon-wrapper">
    <div
      v-for="(message, key) in messages"
      class="main-chat-content"
      @click="openChatbox(key)"
    >
      <p class="chat-icon"></p>
      <p class="chat-name">{{ findObjectWithMaxCreatedAt(message) }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const messages = useState('messages');
const { user } = useUser();

const currentUserChatId = useState('currentUserChatId');

const findObjectWithMaxCreatedAt = (obj) => {
  const objEnt = Object.values(obj);

  const lastForeginMessage = objEnt.find((mes) => mes.userId != user.value.uid);

  return lastForeginMessage.username;
};

const openChatbox = (uid: string) => {
  currentUserChatId.value = uid;
  const isChatboxOpen = useState('isChatboxOpen');
  isChatboxOpen.value = !isChatboxOpen.value;
};
</script>

<style lang="scss" scoped>
.chat-icon-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background-color: white;
  z-index: 8;
  margin-top: 5px;
}
.main-chat-content {
  border: 1px solid var(--light-dark-color);
  border-radius: 10px;
  margin: 5px 0;
  display: flex;
  align-items: center;
}

.chat-icon {
  width: 30px;
  min-width: 30px;
  height: 30px;
  margin: 0 10px;
  background-image: url('@/assets/icons/speech-bubble-icon.svg');
  background-repeat: no-repeat;
  background-position: center;
}

.chat-name {
  width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-style: italic;
  text-decoration: underline;
  cursor: pointer;
}
</style>

<template>
  <div ref="chatboxRef" class="chat-box">
    <span class="close-chat-button" @click="isChatboxOpen = false"></span>
    <div v-if="currentUserChatProduct" class="chat-product-info">
      <NuxtImg
        v-if="currentUserChatProduct?.images?.[0]?.url"
        class="chat-product-image"
        :src="currentUserChatProduct.images[0].url"
      />
      <NuxtImg
        v-else
        class="chat-product-image"
        src="/assets//guitar-bg.jpg"
        alt="Guitar"
      />
      <p
        class="chat-product-name"
        :class="{ archived: currentUserChatProduct.archived }"
      >
        {{ currentUserChatProduct.name }}
      </p>
      <p v-if="currentUserChatProduct.archived" class="chat-product-archived">
        {{ $t('offerArchived') }}
      </p>

      <p
        class="chat-product-price"
        :class="{ archived: currentUserChatProduct.archived }"
      >
        {{
          currentUserChatProduct.price.amount +
          getCurrency(currentUserChatProduct.price.currency)
        }}
      </p>
    </div>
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
          <textarea
            class="message-input"
            v-model="message"
            :placeholder="$t('startTyping')"
            required
            @keydown.enter.prevent="send"
          />

          <Transition>
            <EmojiPicker
              v-if="showEmojiPicker"
              ref="emojiRef"
              class="emoji-picker"
              @onSelectEmoji="(emoji) => onSelectEmoji(emoji)"
            />
          </Transition>
          <button
            type="button"
            class="emoji-picker-button"
            @click="showEmojiPicker = true"
          ></button>
          <button class="message-send-button" type="submit"></button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const currentUserChatProduct = useState('currentUserChatProduct');
const whoWroteToMeId = useState('whoWroteToMeId');
const { user } = useUser();
const clickedFromPlp = useState('clickedFromPlp');

const { messages, sendMessage, messagesLoaded } = useChat(
  clickedFromPlp.value
    ? currentUserChatProduct.value.userId
    : whoWroteToMeId.value
);

const isChatboxOpen = useState('isChatboxOpen');

const bottom = ref(null);
const message = ref('');
const chatboxRef = ref();
const emojiRef = ref();
const showEmojiPicker = ref(false);

function onSelectEmoji(emoji) {
  showEmojiPicker.value = false;
  message.value += emoji;
}

onMounted(() => {
  nextTick(() => {
    bottom.value?.scrollIntoView({ behavior: 'smooth' });
  });

  setTimeout(() => {
    document.addEventListener('click', handleClickInside);
  }, 500);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickInside);
});

const handleClickInside = (event) => {
  if (!(chatboxRef.value && chatboxRef.value.contains(event.target))) {
    isChatboxOpen.value = false;
  }
};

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
  if (!message.value.trim()) return;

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
  background-color: var(--background-color);
  border: 1px solid var(--medium-grey);
  border-radius: 10px;
  -webkit-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  -moz-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  z-index: 9;
}

.close-chat-button {
  position: absolute;
  right: 10px;
  top: 10px;
  width: 15px;
  height: 15px;
  background-color: transparent;
  border-radius: 50%;
  background-image: url('@/assets/icons/close-line-icon.svg');
  filter: invert(var(--invert-value));
  background-repeat: no-repeat;
  background-position: center;
}

.chat-product {
  &-info {
    display: flex;
    align-items: center;
    padding: 5px;
    margin: 5px;
    border: 1px solid var(--light-grey-color);
    border-radius: 10px;
  }

  &-image {
    width: 60px;
    min-width: 60px;
    height: 60px;
    border: 1pix solid var(--medium-grey);
    border-radius: 10px;
    object-fit: cover;
  }

  &-name {
    margin: 0 0 0 10px;
    font-size: 18px;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  &-price {
    margin-left: auto;
    margin-right: 10px;
    font-style: italic;
    font-weight: 800;
    min-width: 60px;
  }

  &-archived {
    position: absolute;
    top: 20px;
    left: 140px;
    margin: 5px;
    padding: 5px;
    font-size: 14px;
    text-align: center;
    border: 1px solid var(--dark-color);
    border-radius: 5px;
    color: var(--text-color);
  }
}

.archived {
  color: var(--archived-text);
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
  padding: 5px 15px;
  border: none;
  border-radius: 10px;
  flex-grow: 1;
  resize: none;
  font-size: 16px;
  background-color: var(--input-background);
  color: var(--text-color);

  @include hide-scrollbar;

  &:focus {
    outline: 1px solid var(--medium-grey);
  }
}

.emoji-picker {
  position: absolute;
  bottom: 0;
  right: 0;
  z-index: 10;

  &-button {
    width: 40px;
    height: 48px;
    background-color: transparent;
    border: none;
    background-image: url('@/assets/icons/happy-icon.svg');
    background-repeat: no-repeat;
    background-position: center;
    background-size: 50%;
    filter: opacity(60%) invert(var(--invert-value));
  }
}

.message-send-button {
  width: 40px;
  height: 48px;
  background-color: transparent;
  border: none;
  background-image: url('@/assets/icons/sent-icon.svg');
  background-repeat: no-repeat;
  background-position: center;
  background-size: 50%;
  filter: opacity(60%) invert(var(--invert-value));
}

.v-enter-active,
.v-leave-active {
  transition: all 0.1s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
  transform: scale(0.1);
  transform-origin: center;
}
</style>

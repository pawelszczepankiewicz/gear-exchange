<template>
  <div class="chat-icon-wrapper">
    <!-- this iterates over current user products chats -->
    <p v-if="Object.keys(buyingMessages).length != 0" class="offer-type-label">
      {{ $t('buying') }}
    </p>
    <div v-if="messages" v-for="(message, productId) in buyingMessages">
      <!-- this iterates over respients of those chats -->
      <div
        v-for="(mes, recId) in message"
        v-if="getProductById(productId)"
        class="main-chat-content"
        @click="openChatbox(recId, productId)"
      >
        <p class="chat-icon"></p>
        <div class="chat-info">
          <p class="chat-product">{{ getProductById(productId) }}</p>
          <p class="chat-name">{{ getNameById(mes) }}</p>
          <ChatCounter
            class="chat-counter"
            :count="getUnreadMessagesCount(mes)"
          />
        </div>
      </div>
    </div>
    <p v-if="Object.keys(sellingMessages).length != 0" class="offer-type-label">
      {{ $t('selling') }}
    </p>
    <div v-if="messages" v-for="(message, productId) in sellingMessages">
      <!-- this iterates over respients of those chats -->
      <div
        v-for="(mes, recId) in message"
        v-if="getProductById(productId)"
        class="main-chat-content"
        @click="openChatbox(recId, productId)"
      >
        <p class="chat-icon"></p>
        <div class="chat-info">
          <p class="chat-product">{{ getProductById(productId) }}</p>
          <p class="chat-name">{{ getNameById(mes) }}</p>
          <ChatCounter
            class="chat-counter"
            :count="getUnreadMessagesCount(mes)"
          />
        </div>
      </div>
    </div>
    <div class="chat-no-message" v-else>{{ $t('noMessages') }}</div>
  </div>
</template>

<script setup lang="ts">
const messages = useState('messages');
const { user } = useUser();
const currentProducts = ref([]);
const currentUserChatProduct = useState('currentUserChatProduct');
const whoWroteToMeId = useState('whoWroteToMeId');
const { t } = useI18n();

const buyingMessages = ref({});
const sellingMessages = ref({});

const isMyOffer = (id) => {
  const productChat = currentProducts.value.find((prod) => prod.id == id);

  if (productChat?.userId == user.value.uid) {
    return true;
  } else {
    return false;
  }
};

const openChatbox = async (recId, productId: string) => {
  const clickedFromPlp = useState('clickedFromPlp');
  clickedFromPlp.value = false;

  //here need recipient ID
  whoWroteToMeId.value = recId;

  const currentProduct = await useSingleProduct(productId);
  currentUserChatProduct.value = currentProduct.product.value;

  const isChatboxOpen = useState('isChatboxOpen');
  isChatboxOpen.value = !isChatboxOpen.value;
};

watch(
  messages,
  async () => {
    if (!messages.value) return;
    const productsIds = Object.keys(messages.value);

    for (const productId of productsIds) {
      const prod = await useSingleProduct(productId);

      if (prod?.product.value) {
        currentProducts.value.push(prod.product.value);
      }
    }

    for (const key in messages.value) {
      // Check the condition for each key (e.g., if the key contains 'key3')
      if (isMyOffer(key)) {
        // If the condition is met, add the key-value pair to the object with the condition met
        sellingMessages.value[key] = messages.value[key];
      } else {
        // If the condition is not met, add the key-value pair to the object with the condition not met
        buyingMessages.value[key] = messages.value[key];
      }
    }
  },
  { immediate: true }
);

const getNameById = (id) => {
  if (!id) return;
  const messageArray = Object.values(id);
  const mes = messageArray.find((message) => {
    return message.userId != user.value.uid;
  });

  return (
    mes?.username?.substring(0, mes?.username.indexOf(' ')) ||
    mes?.username ||
    t('waitingForResponse')
  );
};

const getProductById = (id) => {
  const productChat = currentProducts.value.find((prod) => prod.id == id);

  if (productChat?.name) {
    return productChat.name;
  } else {
    return null;
  }
};

const getUnreadMessagesCount = (chat) => {
  let unreadMessages = 0;

  // Iterate through each message in the user's messages
  for (const messageId in chat) {
    const message = chat[messageId];

    // If the message is unread, increment the unread count
    if (message.unread === true) {
      unreadMessages++;
    }
  }

  return unreadMessages;
};
</script>

<style lang="scss" scoped>
.chat-icon-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background-color: var(--background-color);
  z-index: 8;
  margin-top: 5px;
}
.main-chat-content {
  position: relative;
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
  filter: invert(var(--invert-value));
  background-repeat: no-repeat;
  background-position: center;
}

.offer-type-label {
  margin: 0;
  color: var(--medium-grey);
  font-style: italic;
  font-size: 14px;
}

.chat {
  &-info {
    max-width: 250px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    margin-right: 5px;
  }

  &-product {
    width: 100%;
    margin: 5px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    cursor: pointer;
    font-weight: 600;
  }
  &-name {
    width: 100%;
    margin: 5px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-style: italic;
    cursor: pointer;
    font-size: 12px;
    color: var(--medium-grey);
  }

  &-counter {
    margin: 0;
    position: absolute;
    text-align: center;
    left: 30px;
    top: 7px;
    background-color: var(--warning-color);
    border-radius: 50%;
    width: 17px;
    height: 17px;
    color: var(--background-color);
    outline: 2px solid var(--background-color);
    font-size: 14px;
    font-weight: 600;
  }

  &-no-message {
    text-align: center;
    font-style: italic;
  }
}
</style>

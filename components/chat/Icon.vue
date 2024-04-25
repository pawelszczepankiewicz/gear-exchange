<template>
  <div class="chat-icon-wrapper">
    <div
      v-for="(message, productId) in messages"
      class="main-chat-content"
      @click="openChatbox(message, productId)"
    >
      <p class="chat-icon"></p>
      <div class="chat-info">
        <p class="chat-product">{{ getProductById(productId) }}</p>
        <p class="chat-name">{{ getNameById(message) }}</p>
        <p class="chat-counter">
          {{ getUnreadMessagesCount(message) }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const messages = useState('messages');
const { user } = useUser();
const currentProducts = ref([]);

const currentUserChatProduct = useState('currentUserChatProduct');
const whoWroteToMeId = useState('whoWroteToMeId');

watch(messages, async () => {
  if (!messages.value) return;
  const productsIds = Object.keys(messages.value);

  for (const productId of productsIds) {
    const prod = await useSingleProduct(productId);
    currentProducts.value.push(prod.product.value);
  }
});

const getNameById = (id) => {
  if (!id) return;
  const firstKey = Object.keys(id)[0];
  const firstObject = id[firstKey];
  const secondObject = Object.values(firstObject);
  const mes = secondObject.find((message) => {
    return message.userId != user.value.uid;
  });

  return mes?.username || 'oczekiwanie na odpowiedź...';
};

const getProductById = (id) => {
  return currentProducts.value.find((prod) => prod.id == id)?.name;
};

const getUnreadMessagesCount = (chat) => {
  let unreadMessages = 0;

  for (const userId in chat) {
    const userMessages = chat[userId];

    // Iterate through each message in the user's messages
    for (const messageId in userMessages) {
      const message = userMessages[messageId];

      // If the message is unread, increment the unread count
      if (message.unread === true) {
        unreadMessages++;
      }
    }
  }
  console.log('chat ', unreadMessages);

  return unreadMessages;
};

const openChatbox = async (message, productId: string) => {
  const clickedFromPlp = useState('clickedFromPlp');
  clickedFromPlp.value = false;

  whoWroteToMeId.value = Object.keys(message)[0];

  const currentProduct = await useSingleProduct(productId);
  currentUserChatProduct.value = currentProduct.product.value;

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
  background-repeat: no-repeat;
  background-position: center;
}

.chat {
  &-info {
    max-width: 250px;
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
    background-color: red;
    border-radius: 50%;
    width: 17px;
    height: 17px;
    color: white;
    outline: 2px solid white;
    font-size: 14px;
    font-weight: 600;
  }
}
</style>

import {
  ref as dbRef,
  onValue,
  onChildAdded,
  update,
  push,
  serverTimestamp,
} from 'firebase/database';
import { ref as vueRef } from 'vue';

export function useChat(recipientUid: string) {
  const { $database } = useNuxtApp();
  const { user } = useUser();
  const messages = vueRef([]);
  const messagesLoaded = vueRef(false);

  const currentUserChatProduct = useState('currentUserChatProduct');

  let messagesRef = null;
  let unsubscribe = null;

  watch(
    currentUserChatProduct,
    (newValue) => {
      console.log(
        `messages/${user.value.uid}/${currentUserChatProduct.value.id}/${recipientUid}`
      );
      console.log(user.value);

      if (user) {
        messagesRef = dbRef(
          $database,
          `messages/${user.value.uid}/${currentUserChatProduct.value.id}/${recipientUid}`
        );

        unsubscribe = onValue(messagesRef, (snapshot) => {
          const data = snapshot.val();

          // TODO for each message marked as read onValue triggers
          if (data) {
            Object.keys(data).forEach((messageId) => {
              const messageRef = dbRef(
                $database,
                `messages/${user.value.uid}/${currentUserChatProduct.value.id}/${recipientUid}/${messageId}`
              );
              // Update the unread field in the database
              update(messageRef, { unread: false });
            });
          }

          messages.value = data;
          messagesLoaded.value = true;
        });
      } else {
        // If user becomes null, unsubscribe from Firebase listeners
        if (unsubscribe) {
          unsubscribe();
        }
        // Reset messages and messagesLoaded
        messages.value = [];
        messagesLoaded.value = false;
      }
    },
    { immediate: true } // Trigger the watcher immediately on load
  );

  onUnmounted(() => {
    if (unsubscribe) {
      unsubscribe();
    }
  });

  const sendMessage = (text: string) => {
    if (!user.value && recipientUid) return;

    const messageData = {
      username: user.value.displayName,
      userId: user.value.uid,
      text: text,
      createdAt: serverTimestamp(),
      productId: currentUserChatProduct.value.id,
      unread: true,
    };

    const senderRef = dbRef(
      $database,
      `messages/${user.value.uid}/${currentUserChatProduct.value.id}/${recipientUid}`
    );
    console.log(recipientUid);

    const recipientRef = dbRef(
      $database,
      `messages/${recipientUid}/${currentUserChatProduct.value.id}/${user.value.uid}`
    );

    push(senderRef, messageData);
    push(recipientRef, messageData);
  };

  return {
    messages,
    sendMessage,
    messagesLoaded,
  };
}

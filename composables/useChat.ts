import {
  ref as dbRef,
  onValue,
  onChildAdded,
  update,
  push,
  serverTimestamp,
  Database,
  type Unsubscribe,
} from 'firebase/database';
import { ref as vueRef } from 'vue';

export function useChat(recipientUid: string) {
  const { $database } = useNuxtApp();
  const firbaseDatabase: Database = $database as Database;
  const { user } = useUser();
  const messages = vueRef([]);
  const messagesLoaded = vueRef(false);

  const currentUserChatProduct = useState<{ id: string }>(
    'currentUserChatProduct'
  );

  let messagesRef = null;
  let unsubscribe: Unsubscribe | null = null;

  watch(
    currentUserChatProduct,
    (newValue) => {
      if (user.value && currentUserChatProduct.value) {
        messagesRef = dbRef(
          firbaseDatabase,
          `messages/${user.value.uid}/${currentUserChatProduct.value.id}/${recipientUid}`
        );

        unsubscribe = onValue(messagesRef, (snapshot) => {
          const data = snapshot.val();

          // TODO for each message marked as read onValue triggers
          if (data && user.value && currentUserChatProduct.value) {
            Object.keys(data).forEach((messageId) => {
              if (user.value && currentUserChatProduct.value) {
                const messageRef = dbRef(
                  firbaseDatabase,
                  `messages/${user.value.uid}/${currentUserChatProduct.value.id}/${recipientUid}/${messageId}`
                );
                // Update the unread field in the database
                update(messageRef, { unread: false });
              }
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

    if (user.value && currentUserChatProduct.value) {
      const messageData = {
        username: user.value.displayName,
        userId: user.value.uid,
        text: text,
        createdAt: serverTimestamp(),
        productId: currentUserChatProduct.value.id,
        unread: true,
      };

      const senderRef = dbRef(
        firbaseDatabase,
        `messages/${user.value.uid}/${currentUserChatProduct.value.id}/${recipientUid}`
      );

      const recipientRef = dbRef(
        firbaseDatabase,
        `messages/${recipientUid}/${currentUserChatProduct.value.id}/${user.value.uid}`
      );

      push(senderRef, messageData);
      push(recipientRef, messageData);
    }
  };

  return {
    messages,
    sendMessage,
    messagesLoaded,
  };
}

import {
  ref as dbRef,
  onValue,
  onChildAdded,
  push,
  serverTimestamp,
} from 'firebase/database';
import { ref as vueRef } from 'vue';

export function useChat(recipientUid: string) {
  const { $database } = useNuxtApp();
  const { user } = useUser();
  const messages = vueRef([]);
  const messagesLoaded = vueRef(false);

  const userChatId = useState('currentUserChatId');

  let messagesRef = null;
  let unsubscribe = null;

  watch(
    userChatId,
    (newValue) => {
      if (user) {
        messagesRef = dbRef(
          $database,
          `messages/${user.value.uid}/${recipientUid}`
        );

        unsubscribe = onValue(messagesRef, (snapshot) => {
          const data = snapshot.val();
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

  const sendMessage = (text: string) => {
    console.log('send message');
    if (!user.value) return;

    const messageData = {
      username: user.value.displayName,
      userId: user.value.uid,
      text: text,
      createdAt: serverTimestamp(),
    };

    const senderRef = dbRef(
      $database,
      `messages/${user.value.uid}/${recipientUid}`
    );
    const recipientRef = dbRef(
      $database,
      `messages/${recipientUid}/${user.value.uid}`
    );

    //    const newMessageKey = push(senderRef).key;
    //    const updates = {};
    //    updates[`/${newMessageKey}`] = messageData;

    push(senderRef, messageData);
    push(recipientRef, messageData);
  };

  return {
    messages,
    sendMessage,
    messagesLoaded,
  };
}

import { ref as dbRef, onValue } from 'firebase/database';

export function useChatListner() {
  const { $database } = useNuxtApp();
  const { user } = useUser();
  const messages = useState('messages');
  const globalUnreadMessages = useState('globalUnreadMessages');

  let newMessagesRef = null;
  let unsubscribe = null;

  watch(
    user,
    (newValue) => {
      if (!newValue) return;
      newMessagesRef = dbRef($database, `messages/${newValue.uid}`);

      unsubscribe = onValue(newMessagesRef, (snapshot) => {
        messages.value = snapshot.val();
        globalUnreadMessages.value = countUnreadMessages(messages.value);
      });

      console.log('messages watcher ', messages.value);
    },
    { immediate: true }
  );

  function countUnreadMessages(allMessages) {
    let unreadCount = 0;

    // Iterate through each conversation
    for (const productId in allMessages) {
      const users = allMessages[productId];
      for (const userId in users) {
        const messages = users[userId];
        for (const messageId in messages) {
          const message = messages[messageId];
          if (message.unread === true) {
            unreadCount++;
          }
        }
      }
    }

    return unreadCount;
  }

  onUnmounted(() => {
    if (unsubscribe) {
      // check if listinier disconnected when user log out
      unsubscribe();
    }
  });
}

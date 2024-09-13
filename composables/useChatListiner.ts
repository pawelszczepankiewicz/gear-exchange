import {
  Database,
  ref as dbRef,
  onValue,
  type Unsubscribe,
} from 'firebase/database';

interface ChatMessages {
  [key: string]: {
    [key: string]: {
      [key: string]: {
        unread: boolean;
      };
    };
  };
}

export function useChatListner() {
  const { $database } = useNuxtApp();
  const { user } = useUser();
  const messages = useState('messages');
  const globalUnreadMessages = useState('globalUnreadMessages');

  let newMessagesRef = null;
  let unsubscribe: Unsubscribe | null = null;

  // can use here onAuthStateChanges()
  watch(
    user,
    (newValue) => {
      if (!newValue) return;
      newMessagesRef = dbRef($database as Database, `messages/${newValue.uid}`);

      unsubscribe = onValue(newMessagesRef, (snapshot) => {
        messages.value = snapshot.val();
        globalUnreadMessages.value = countUnreadMessages(
          messages.value as ChatMessages
        );
      });
    },
    { immediate: true }
  );

  function countUnreadMessages(allMessages: ChatMessages) {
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

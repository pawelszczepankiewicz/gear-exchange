import {
  ref as dbRef,
  onValue,
  onChildAdded,
  push,
  serverTimestamp,
} from 'firebase/database';
import { ref as vueRef } from 'vue';

export function useChatListner() {
  const { $database } = useNuxtApp();
  const { user } = useUser();

  const isChatboxOpen = useState('isChatboxOpen');
  //const recipientIds = useState('recipientIds', () => []);
  const messages = useState('messages');

  let newMessagesRef = null;
  let unsubscribe = null;

  watch(
    user,
    (newValue) => {
      if (!newValue) return;
      newMessagesRef = dbRef($database, `messages/${newValue.uid}`);

      unsubscribe = onValue(newMessagesRef, (snapshot) => {
        //recipientIds.value = Object.keys(snapshot.val());
        messages.value = snapshot.val();
      });
    },
    { immediate: true }
  );

  onUnmounted(() => {
    if (unsubscribe) {
      unsubscribe();
    }
  });
}

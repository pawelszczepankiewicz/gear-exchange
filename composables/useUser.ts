import { onAuthStateChanged } from 'firebase/auth';

export default function useUser() {
  const { $auth } = useNuxtApp();

  const user = ref<User | null>(null);
  const loading = ref(true);

  if ($auth) {
    user.value = $auth.currentUser;

    onAuthStateChanged($auth, (userData: User) => {
      user.value = userData;
      loading.value = false;
    });
  }

  return { user, loading };
}

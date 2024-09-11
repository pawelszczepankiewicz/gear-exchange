import { onAuthStateChanged, type Auth } from 'firebase/auth';

export default function useUser() {
  const { $auth } = useNuxtApp();
  const authData: Auth = $auth as Auth;

  const user = ref<User | null>(null);
  const loading = ref(true);

  if (authData) {
    user.value = authData.currentUser;

    onAuthStateChanged(authData, (userData: User | null) => {
      user.value = userData;
      loading.value = false;
    });
  }

  return { user, loading };
}

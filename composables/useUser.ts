import { onAuthStateChanged } from "firebase/auth"

export default function useUser() {
    const { $auth } = useNuxtApp()

    const user = ref(null)
    const loading = ref(true)

    if ($auth) {
        user.value = $auth.currentUser

        onAuthStateChanged($auth, (userData) => {
            user.value = userData;
            loading.value = false
        })

    }

    return { user, loading }
}
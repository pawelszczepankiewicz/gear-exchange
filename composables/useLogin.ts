import { signInWithEmailAndPassword } from "firebase/auth";

const error = ref(null)
const isPending = ref(false)

const login = async (email: string, password: string) => {
    error.value = null
    isPending.value = true
    const { $auth } = useNuxtApp();

    try {
        const res = await signInWithEmailAndPassword($auth, email, password)
        console.log(res);

        if (!res) {
            throw new Error('Could not login')
        }

        error.value = null
        isPending.value = false

    } catch (err: any) {
        error.value = err.message
        isPending.value = false
    }
}

export default function useLogin() {
    return { login, error, isPending }
}
import { collection, onSnapshot } from "firebase/firestore";

// NOT USED, this composable can be used to change data in real time in UI

const documents = ref([]);

export default function useCollection(colltionData) {
    const { $firestore } = useNuxtApp()

    if ($firestore) {
        let colRef = collection($firestore, colltionData)

        const unsub = onSnapshot(colRef, snapshot => {
            let results = [];

            snapshot.docs.forEach(doc => {
                results.push({ ...doc.data(), id: doc.id })
            });

            documents.value = results
        })

        watchEffect((onInvalidate) => {
            onInvalidate(() => unsub())
        })
    }

    return { documents }
}
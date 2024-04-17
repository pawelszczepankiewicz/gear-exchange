import { collection, getDocs } from "firebase/firestore";

// NOT USED, this composable can be used to change data in real time in UI

const documents = ref([]);

export default async function useCollection(colltionName) {
    const { $firestore } = useNuxtApp();
    const colRef = collection($firestore, colltionName);

    try {
        const docSnap = await getDocs(colRef);
        let docs = [];
        docSnap.docs.forEach((doc) => docs.push({ ...doc.data(), id: doc.id }));
        documents.value = docs;
    } catch (error) {
        console.log(error);
    }

    return { documents }
}
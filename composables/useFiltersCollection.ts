import { collection, query, getDocs, Firestore } from 'firebase/firestore';

const documents = ref<{ id: string }[]>([]);

export default async function useFiltersCollection(collectionName: string) {
  const { $firestore } = useNuxtApp();
  const colRef = collection($firestore as Firestore, collectionName);

  try {
    let docSnap;

    const q = query(colRef);
    docSnap = await getDocs(q);

    let docs: { id: string }[] = [];
    docSnap.docs.forEach((doc) => {
      docs.push({ ...doc.data(), id: doc.id });
    });

    documents.value = docs;
  } catch (error) {
    console.error(error);
    documents.value = [];
  }

  return { documents };
}

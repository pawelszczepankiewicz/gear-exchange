import { collection, query, getDocs, addDoc } from 'firebase/firestore';
import { filtersConstantData } from '~/data/constantData';

const documents = ref([]);

export default async function useFiltersCollection(collectionName: string) {
  const { $firestore } = useNuxtApp();
  const colRef = collection($firestore, collectionName);

  // Add all filters
  // const colRef = collection($firestore, 'filters');
  // for (const filter of filtersConstantData) {
  //   await addDoc(colRef, filter);
  // }

  try {
    let docSnap;

    const q = query(colRef);
    docSnap = await getDocs(q);

    let docs = [];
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

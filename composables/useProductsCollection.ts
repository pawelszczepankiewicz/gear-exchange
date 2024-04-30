import {
  collection,
  query,
  limit,
  where,
  orderBy,
  getDocs,
} from 'firebase/firestore';

const documents = ref([]);
const lastFetched = ref(null);

export default async function useProductsCollection(
  collectionName: string,
  limitDocs?: number,
  lastVisible?: Object
) {
  const { $firestore } = useNuxtApp();
  const colRef = collection($firestore, collectionName);
  const isLoading = ref(false);

  try {
    let docSnap;
    isLoading.value = true;

    if (limitDocs) {
      const q = query(
        colRef,
        where('name', '>', lastVisible ? lastVisible.id : ''),
        orderBy('name'),
        limit(limitDocs)
      );
      docSnap = await getDocs(q);
    } else {
      const q = query(
        colRef,
        where('archived', '==', false),
        orderBy('createdAt', 'desc')
      );
      docSnap = await getDocs(q);
    }

    let docs = [];
    docSnap.docs.forEach((doc) => {
      lastFetched.value = doc;
      docs.push({ ...doc.data(), id: doc.id });
    });
    documents.value = docs;
    isLoading.value = false;
  } catch (error) {
    isLoading.value = false;
    console.error(error);
  }

  return { documents, lastFetched, isLoading };
}

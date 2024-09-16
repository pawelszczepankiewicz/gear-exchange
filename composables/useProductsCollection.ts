import {
  collection,
  query,
  where,
  orderBy,
  getDocs,
  Firestore,
  type OrderByDirection,
} from 'firebase/firestore';

const documents = ref<{ id: string }[]>([]);
const lastFetched = ref(null);

export default async function useProductsCollection(
  collectionName: string,
  sorting = 'createdAt',
  direction: OrderByDirection = 'desc'
) {
  const { $firestore } = useNuxtApp();
  const colRef = collection($firestore as Firestore, collectionName);
  const isLoading = ref(false);

  const sortingType = orderBy(sorting, direction);

  try {
    let docSnap;
    isLoading.value = true;

    const q = query(colRef, where('archived', '==', false), sortingType);
    docSnap = await getDocs(q);

    let docs: { id: string }[] = [];
    docSnap.docs.forEach((doc) => {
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

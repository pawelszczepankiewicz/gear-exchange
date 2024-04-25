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

export default async function useuseProductsCollectionCollection(
  collectionName: string,
  limitDocs?: number,
  lastVisible?: Object
) {
  const { $firestore } = useNuxtApp();
  const colRef = collection($firestore, collectionName);

  try {
    let docSnap;

    if (limitDocs) {
      console.log('in lim');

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
        orderBy('createdAt')
      );
      docSnap = await getDocs(q);
    }

    let docs = [];
    docSnap.docs.forEach((doc) => {
      lastFetched.value = doc;
      docs.push({ ...doc.data(), id: doc.id });
    });
    documents.value = docs;
  } catch (error) {
    console.log(error);
  }

  return { documents, lastFetched };
}

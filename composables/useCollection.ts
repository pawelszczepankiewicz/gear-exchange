import {
  collection,
  query,
  limit,
  where,
  orderBy,
  getDocs,
} from 'firebase/firestore';

// NOT USED, this composable can be used to change data in real time in UI

const documents = ref([]);
const lastFetched = ref(null);

export default async function useCollection(
  collectionName: string,
  limitDocs?: number,
  lastVisible?: Object
) {
  const { $firestore } = useNuxtApp();
  const colRef = collection($firestore, collectionName);

  try {
    let docSnap;

    if (limit) {
      const q = query(
        colRef,
        where('name', '>', lastVisible ? lastVisible.id : ''),
        orderBy('name'),
        limit(limitDocs)
      );
      docSnap = await getDocs(q);
    } else {
      docSnap = await getDocs(colRef);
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

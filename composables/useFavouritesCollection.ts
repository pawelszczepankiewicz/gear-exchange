import {
  doc,
  setDoc,
  updateDoc,
  deleteField,
  onSnapshot,
  Firestore,
} from 'firebase/firestore';

export default async function useFavouritesCollection() {
  const { user } = useUser();

  const { $firestore } = useNuxtApp();
  const firestoreService = $firestore as Firestore;
  const favorites = ref([]);
  let unsub;

  const fav = useState('fav');

  const loadFavorites = async () => {
    if (user.value) {
      unsub = onSnapshot(
        doc(firestoreService, 'favorites', user.value.uid),
        (doc) => {
          fav.value = doc.data();
        }
      );
    }
  };

  const addToFavourites = async (productId: string) => {
    if (!productId || !user.value) return;
    try {
      const favoriteRef = doc(firestoreService, 'favorites', user.value.uid);
      await setDoc(favoriteRef, { [productId]: true }, { merge: true });
    } catch (error) {
      console.error('Cannot add to favourites.');
    }
  };

  const removeFromFavorites = async (productId: string) => {
    if (!productId || !user.value) return;
    const favoriteRef = doc(firestoreService, 'favorites', user.value.uid);
    await updateDoc(favoriteRef, { [productId]: deleteField() });
  };

  return { addToFavourites, removeFromFavorites, loadFavorites, favorites };
}

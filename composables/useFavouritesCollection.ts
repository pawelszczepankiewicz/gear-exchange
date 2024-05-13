import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteField,
  onSnapshot,
} from 'firebase/firestore';

export default async function useFavouritesCollection() {
  const { user } = useUser();

  const { $firestore } = useNuxtApp();
  const favorites = ref([]);
  let unsub;

  const fav = useState('fav');

  const loadFavorites = async () => {
    if (user.value) {
      unsub = onSnapshot(
        doc($firestore, 'favorites', user.value.uid),
        (doc) => {
          fav.value = doc.data();
        }
      );
    }
  };

  const addToFavourites = async (productId: string) => {
    if (!productId || !user) return;
    try {
      const favoriteRef = doc($firestore, 'favorites', user.value.uid);
      await setDoc(favoriteRef, { [productId]: true }, { merge: true });
    } catch (error) {
      console.error('Cannot add to favourites.');
    }
  };

  const removeFromFavorites = async (productId: string) => {
    if (!productId || !user) return;
    const favoriteRef = doc($firestore, 'favorites', user.value.uid);
    await updateDoc(favoriteRef, { [productId]: deleteField() });
  };

  return { addToFavourites, removeFromFavorites, loadFavorites, favorites };
}

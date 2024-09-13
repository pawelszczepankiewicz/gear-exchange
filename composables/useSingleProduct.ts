import { collection, doc, Firestore, getDoc } from 'firebase/firestore';

const product = ref();

export default async function useSingleProduct(productId: string) {
  if (!productId) return;

  const { $firestore } = useNuxtApp();

  try {
    const documentRef = doc(
      collection($firestore as Firestore, 'guitars'),
      productId
    );

    const docSnapshot = await getDoc(documentRef);

    if (docSnapshot.exists()) {
      product.value = { ...docSnapshot.data(), id: docSnapshot.id };
    }
  } catch (error) {
    console.error(error);
    product.value = {};
  }

  return { product };
}

<template>
  <div class="my-items-wrapper">
    <MiniProductCard
      v-for="(product, index) in documents"
      class="mini-product-card"
      :key="index"
      :product="product"
      :seed="index"
    />
  </div>
</template>

<script setup lang="ts">
import {
  collection,
  query,
  where,
  getDocs,
  onSnapshot,
} from 'firebase/firestore';
const { user } = useUser();
const documents = ref(null);

// Wait for loading to be false and user data to be available
const { $firestore } = useNuxtApp();

try {
  const q = query(
    collection($firestore, 'guitars'),
    where('userId', '==', user.value.uid)
  );

  const unsub = onSnapshot(q, (querySnapshot) => {
    let docs = [];
    querySnapshot.docs.forEach((doc) => {
      docs.push({ ...doc.data(), id: doc.id });
    });
    documents.value = docs;
  });

  watchEffect((onInvalidate) => {
    onInvalidate(() => unsub());
  });

  //const querySnapshot = await getDocs(q);
} catch (error) {
  console.log(error);
}
</script>

<style lang="scss" scoped>
.my-items-wrapper {
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  max-height: calc(100vh - 350px);

  @include hide-scrollbar;
}
</style>

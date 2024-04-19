<template>
  <div class="my-items-wrapper">
    <MiniProductCard
      v-for="(product, index) in documents"
      :key="index"
      :product="product"
      :seed="index"
    />
  </div>
</template>

<script setup lang="ts">
import { collection, query, where, getDocs } from 'firebase/firestore';
const { user } = useUser();
const documents = ref(null);

// Wait for loading to be false and user data to be available
const { $firestore } = useNuxtApp();

const q = query(
  collection($firestore, 'guitars'),
  where('userId', '==', user.value.uid)
);

try {
  const querySnapshot = await getDocs(q);

  let docs = [];
  querySnapshot.docs.forEach((doc) => {
    // doc.data() is never undefined for query doc snapshots
    docs.push({ ...doc.data(), id: doc.id });
  });
  documents.value = docs; // Set documents value after looping through querySnapshot
} catch (error) {
  console.log(error);
}
</script>

<style lang="scss">
.my-items-wrapper {
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  max-height: calc(100vh - 350px);
}
</style>

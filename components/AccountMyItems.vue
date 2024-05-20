<template>
  <div v-if="documents && documents.length > 0" class="my-items-wrapper">
    <MiniProductCard
      v-for="(product, index) in documents"
      class="mini-product-card"
      :key="index"
      :product="product"
      :seed="index"
    />
  </div>
  <div class="no-my-items" v-else>{{ $t('noOffers') }}</div>
</template>

<script setup lang="ts">
import { collection, query, where, onSnapshot } from 'firebase/firestore';
const { user } = useUser();
const documents = ref(null);
const { $firestore } = useNuxtApp();

try {
  const q = query(
    collection($firestore, 'guitars'),
    where('userId', '==', user.value.uid)
  );

  const unsub = onSnapshot(
    q,
    (querySnapshot) => {
      let docs = [];
      querySnapshot.docs.forEach((doc) => {
        docs.push({ ...doc.data(), id: doc.id });
      });

      docs.sort((a, b) => {
        if (a.archived && !b.archived) return 1;
        if (!a.archived && b.archived) return -1;
        return 0;
      });

      documents.value = docs;
    },
    (error) => {
      console.error('Error fetching documents: ', error);
      documents.value = [];
    }
  );

  watchEffect((onInvalidate) => {
    onInvalidate(() => unsub());
  });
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

.no-my-items {
  text-align: center;
  font-style: italic;
  margin-top: 5px;
}
</style>

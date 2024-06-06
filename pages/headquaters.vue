<template>
  <div class="headquaters">
    <div class="menu-bar">
      <p class="menu-item" @click="setActive('suggestions')">Suggestions</p>
      <p class="menu-item" @click="setActive('help')">Help</p>
    </div>
    <div v-if="active == 'suggestions'" class="main-content">
      <div v-for="suggestion in suggestionsCollection" class="suggestion-card">
        <p class="suggestion-card-id">Suggestion ID: {{ suggestion.id }}</p>
        <p class="suggestion-card-user">User ID: {{ suggestion.user }}</p>
        <p class="suggestion-card-suggestion">{{ suggestion.suggestion }}</p>
      </div>
    </div>
    <div v-if="active == 'help'" class="main-content">
      <div class="suggestion-card">
        <p>No items!</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { collection, query, getDocs } from 'firebase/firestore';

definePageMeta({
  middleware: () => {
    if (true) {
      console.log('Strictly forbidden.');
      return navigateTo('/');
    } else {
      return;
    }
  },
});

const { $firestore } = useNuxtApp();
const suggestionsCollection = ref([]);
const active = ref('suggestions');

const setActive = (value: string) => {
  active.value = value;
};

onMounted(async () => {
  const colRefSugg = collection($firestore, 'suggestions');

  try {
    let docSnap;

    const q = query(colRefSugg);
    docSnap = await getDocs(q);

    let docs = [];
    docSnap.docs.forEach((doc) => {
      docs.push({ ...doc.data(), id: doc.id });
    });
    suggestionsCollection.value = docs;
  } catch (error) {
    console.error(error);
    suggestionsCollection.value = [];
  }
});
</script>

<style scoped lang="scss">
.headquaters {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-template-rows: repeat(5, 1fr);
  grid-column-gap: 0px;
  grid-row-gap: 0px;
}
.menu-bar {
  grid-area: 1 / 1 / 6 / 2;
}
.menu-item {
  cursor: pointer;
  border: 1px solid var(--text-color);
  text-align: center;
  margin: 10px;
  border-radius: 10px;
  padding: 5px;
  &:hover {
    background-color: var(--button-background);
    color: var(--button-border);
  }
}
.main-content {
  grid-area: 1 / 2 / 6 / 6;
}
.suggestion-card {
  border: 1px solid var(--text-color);
  border-radius: 10px;
  padding: 10px;
  margin: 10px;

  &-id {
    color: var(--dark-blue);
    filter: invert(var(--invert-value));
    margin: 0 0 5px 0;
    font-weight: 600;
  }

  &-user {
    margin: 0;
    font-size: 14px;
    font-style: italic;
  }

  &-suggestion {
    text-align: justify;
  }
}
</style>

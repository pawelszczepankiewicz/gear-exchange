<template>
  <div class="glossary">
    <h1>{{ $t('glossary') }}</h1>
    <input
      type="text"
      v-model="searchQuery"
      :placeholder="$t('searchGlossary')"
      class="glossary-search-input"
    />
    <div
      v-if="filteredGlossary.length > 0"
      v-for="item in filteredGlossary"
      :key="item.term[locale]"
      class="glossary-item"
    >
      <h2>{{ item.term[locale] }}</h2>
      <p>{{ item.definition[locale] }}</p>
    </div>
    <p v-else>
      {{ $t('plpNoOffers') }}<br />
      "{{ searchQuery }}"
    </p>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Muzovo | Glossary',
  ogTitle: 'Muzovo | Glossary',
  description: 'Sprawdź najpopularniejsze definicje związne z gitarami.',
  ogDescription: 'Sprawdź najpopularniejsze definicje związne z gitarami.',
  ogImage: 'https://www.muzovo.pl/guitars-tw-bg.jpg',
  twitterCard: 'summary_large_image',
});

import { glossaryData } from '~/data/glossary';
const { locale } = useI18n();

const searchQuery = ref('');

const filteredGlossary = computed(() => {
  return glossaryData.filter(
    (item) =>
      item.term[locale.value]
        .toLowerCase()
        .includes(searchQuery.value.toLowerCase()) ||
      item.definition[locale.value]
        .toLowerCase()
        .includes(searchQuery.value.toLowerCase())
  );
});
</script>

<style scoped lang="scss">
.glossary {
  text-align: center;
}
.glossary-search-input {
  @include input-primary;
  width: 80%;
}
.glossary-item {
  margin-bottom: 1.5rem;
}
.glossary-item h2 {
  font-size: 1.25rem;
  font-weight: bold;
  color: var(--dark-blue);
  filter: invert(var(--invert-value));
}
.glossary-item p {
  font-size: 1rem;
  color: var(--text-color);
}
</style>

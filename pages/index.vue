<template>
  <div><ProductsListing :products="products" /></div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Muzovo | Kup, sprzedaj gitarę',
  ogTitle: 'Muzovo | Kup, sprzedaj gitarę',
  description: 'Najlepsze miejsce aby kupić lub sprzedać gitarę.',
  ogDescription:
    'Najlepsze miejsce aby kupić lub sprzedać gitarę. Zaawansowane filtrowanie i wyszukiwanie pozwala znaleźć gitarę, która Cię interesuje.',
  ogImage: 'https://www.muzovo.pl/muzovo-bg.webp',
  twitterCard: 'summary_large_image',
});

const products = ref([]);
const filtersCalculated = useState('filtersCalculated');
const sorting = useState('sortingType');

watch(sorting, async (newValue) => {
  switch (newValue) {
    case 'createdAt':
      const { documents: guitarsByCreatedDesc } = await useProductsCollection(
        'guitars',
        'createdAt',
        'desc'
      );
      products.value = guitarsByCreatedDesc.value;
      break;
    case 'priceDesc':
      const { documents: guitarsByPriceDesc } = await useProductsCollection(
        'guitars',
        'price',
        'desc'
      );
      products.value = guitarsByPriceDesc.value;
      break;
    case 'priceAsc':
      const { documents: guitarsByPriceAsc } = await useProductsCollection(
        'guitars',
        'price',
        'asc'
      );
      products.value = guitarsByPriceAsc.value;
      break;
    default:
      console.error('Invalid sorting option');
  }
});

onMounted(async () => {
  const { documents } = await useProductsCollection('guitars');
  products.value = documents.value;

  if (!filtersCalculated.value) {
    // Add count to filters
    const currentFilters = useState('filters');

    products.value.forEach((product) => {
      const productFilters = product.filters;

      productFilters.forEach(
        (selectedFilter: { name: string; selected: string }) => {
          // Find the corresponding filter option in the filterOptions array
          const filterOption = currentFilters.value.find(
            (option) => option.name === selectedFilter.name
          );

          if (filterOption) {
            // Increment the count if the selected filter matches the filter option
            const selectedOption = filterOption.options.find(
              (option: { name: string }) =>
                option.name === selectedFilter.selected
            );
            if (selectedOption) {
              if (!selectedOption.hasOwnProperty('count')) {
                selectedOption.count = 1;
              } else {
                selectedOption.count++;
              }
            }
          }
        }
      );
    });
    filtersCalculated.value = true;
  }
});
</script>

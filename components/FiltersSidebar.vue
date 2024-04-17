<template>
  <div :class="['sidebar', { hidden: sidebarHidden }]">
    <div class="filters-sidebar-title">
      <h2>Filters</h2>
    </div>
    <div class="sidebar-filters" v-for="filter in filters" :key="filter.name">
      <Accordion :label="filter.label">
        <p
          class="filters-sidebar-option"
          v-for="option in filter.options"
          :key="option.name"
        >
          <input
            type="checkbox"
            :value="{ name: filter.name, selected: option.name }"
            @change="logSelectedFilters($event, filter.name, option.name)"
          />
          {{ option.label }}
        </p>
      </Accordion>
    </div>
  </div>
</template>

<script setup lang="ts">
import { collection, getDocs, addDoc } from 'firebase/firestore';

const sidebarHidden = useState('filtersSidebarHidden');
const filters = ref([]);
onMounted(async () => {
  const { documents } = await useCollection('filters');
  filters.value = documents.value;

  // TEMP for adding sample products
  //const filters = useState<Filter[]>('filters');
  // const products = useState('filters');
  // filters.value.forEach(async (product) => {
  //   await addDoc(colRef, product);
  // });
});

const selectedFilters = useState(
  'selectedFilters',
  () => [] as SelectedFilter[]
);

const logSelectedFilters = (
  event: Event,
  filterName: string,
  selectedOption: string
) => {
  const target = event.target as HTMLInputElement;

  if (target.checked) {
    selectedFilters.value.push({
      name: filterName,
      selected: selectedOption,
    });
  } else {
    const indexToRemove = selectedFilters.value.findIndex(
      (item) => item.name === filterName && item.selected === selectedOption
    );
    if (indexToRemove !== -1) {
      selectedFilters.value.splice(indexToRemove, 1);
    }
  }
};
</script>

<style lang="scss">
.sidebar {
  position: fixed;
  border-top-right-radius: 25px;
  border-bottom-right-radius: 25px;
  inset: 0 auto 0 0;
  background-color: var(--light-color);
  width: 350px;
  overflow: auto;
  -webkit-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  -moz-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
}

.sidebar-filters {
  text-align: center;
}

.filters-sidebar-title {
  text-align: center;
}

.filters-sidebar-option {
  margin: 5px 0;
  padding: 0 0 0 15px;
}

.filters-button-section {
  position: fixed;
  inset: auto 0 0 0;
  text-align: center;
}
</style>

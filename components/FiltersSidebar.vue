<template>
  <div :class="['sidebar', { 'filters-hidden': filtersSidebarHidden }]">
    <div class="filters-sidebar-title">
      <h2>Filtry</h2>
      <p
        :class="['hide-icon', { 'icon-hidden': filtersSidebarHidden }]"
        @click="toggleFilersSidebar"
      ></p>
    </div>
    <h3 class="filter-location-title">Moja lokalizacja 📌</h3>
    <LocationInput class="filter-location" @place-changed="placeChanged" />
    <h3 class="filter-location-title">Cena</h3>
    <PriceFilter />
    <h3 class="filter-param-title">Parametry</h3>
    <p class="clear-filters" @click="clearFilters">wyczyść filtry</p>
    <div class="sidebar-filters" v-for="filter in filters" :key="filter.name">
      <Accordion
        :label="filter.label"
        :counter="getSelectedFiltersCount(filter)"
        :is-active="filter.sortOrder == 1"
        :show-fold="true"
      >
        <div class="filters-sidebar-option-wrap">
          <input
            class="filters-sidebar-option-search"
            type="text"
            v-model="searchInputs[filter.name]"
            placeholder="Znajdź..."
          />
        </div>
        <p
          class="filters-sidebar-option"
          v-for="option in filter.options"
          :key="option.name"
        >
          <label
            v-if="
              !searchInputs[filter.name] ||
              option.label.includes(searchInputs[filter.name])
            "
            class="filters-sidebar-checkbox-label"
          >
            <input
              class="filters-sidebar-checkbox"
              type="checkbox"
              :value="{ name: filter.name, selected: option.name }"
              :checked="isOptionSelected(filter.name, option.name)"
              @change="onSelectedFilters($event, filter.name, option.name)"
            />
            <span class="filters-sidebar-checkbox-text">{{ option.label }}</span
            ><span class="filters-counter"> ({{ option.count ?? 0 }})</span>
          </label>
        </p>
      </Accordion>
    </div>
    <div class="accept-filters-button-wrapper">
      <button @click="toggleFilersSidebar" class="accept-filters-button">
        Zatwierdź
      </button>
    </div>
    <p v-if="user" class="filter-missing">
      Brakuje filtra lub jest błąd?
      <span @click="isSuggestionModalOpened = true" class="filter-missing-link"
        >Daj nam znać!</span
      >
    </p>
    <BasicModal
      class="suggestion-modal"
      v-if="isSuggestionModalOpened"
      :show-buttons="false"
      @cancel="isSuggestionModalOpened = false"
    >
      <SuggestionBox @close="isSuggestionModalOpened = false" />
    </BasicModal>
  </div>
</template>

<script setup lang="ts">
const currentLocation = ref();
const isSuggestionModalOpened = ref(false);
const filtersSidebarHidden = useState('filtersSidebarHidden', () => true);
const searchInputs = ref({});
const { user } = useUser();

const toggleFilersSidebar = () => {
  filtersSidebarHidden.value = !filtersSidebarHidden.value;
};

const filters = useState('filters');

onMounted(async () => {
  if (window.innerWidth > 1000) {
    filtersSidebarHidden.value = false;
  }

  // TEMP for adding sample products
  //const filters = useState<Filter[]>('filters');
  // const products = useState('filters');
  // filters.value.forEach(async (product) => {
  //   await addDoc(colRef, product);
  // });
});

const placeChanged = (place) => {
  if (!place) return;

  currentLocation.value = {
    address: place.address_components,
    lat: place.geometry.location.lat(),
    lng: place.geometry.location.lng(),
  };

  const previousLocation = useState('location');

  if (previousLocation.value) {
    previousLocation.value = currentLocation.value;
  } else {
    useState('location', () => currentLocation.value);
  }
};

const selectedFilters = useState(
  'selectedFilters',
  () => [] as SelectedFilter[]
);

const onSelectedFilters = (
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

const getSelectedFiltersCount = (filter) => {
  const selFil = selectedFilters.value.filter((fil) => fil.name == filter.name);
  return selFil.length;
};

const isOptionSelected = (filterName, optionName) => {
  return selectedFilters.value.some(
    (filter) => filter.name === filterName && filter.selected === optionName
  );
};

const clearFilters = () => {
  selectedFilters.value = [];
};
</script>

<style lang="scss">
.sidebar {
  position: fixed;
  border-top-right-radius: 25px;
  border-bottom-right-radius: 25px;
  inset: 0 auto 0 0;
  background-color: white;
  width: 100%;
  padding-bottom: 60px;
  overflow-y: auto;
  -webkit-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  -moz-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  transition: 0.3s cubic-bezier(0.36, -0.01, 0, 0.77);
  z-index: 3;

  @include for-tablet() {
    width: 350px;
  }

  @include for-desktop() {
    width: 350px;
  }

  @include hide-scrollbar;
}

.filters-hidden {
  transform: translateX(-100%);
}

.sidebar-filters {
  text-align: center;
  padding: 0 10px;
}

.hide-icon {
  position: absolute;
  top: 3px;
  right: 10px;
  background-image: url('@/assets/icons/angle-circle-left-icon.svg');
  width: 30px;
  height: 30px;
  cursor: pointer;
}

.filters-sidebar-title {
  text-align: center;
}

.filter-param-title {
  margin: 20px 0 10px 10px;
  display: inline-block;
}

.clear-filters {
  border: 1px solid var(--light-dark-color);
  font-style: italic;
  color: var(--medium-grey);
  border-radius: 10px;
  padding: 5px;
  display: inline-block;
  margin: 0 0 0 10px;
  transform: translateY(-3px);
  font-size: 12px;
  cursor: pointer;
}

.filter-location {
  &-title {
    margin: 10px 0 0 10px;
  }

  width: 92%;
  height: 45px;
  margin: 10px;
  border: 1px solid var(--light-dark-color);
  border-radius: 10px;
  text-align: center;
}

.filters-sidebar-option {
  margin: 10px 0;
  padding: 0 0 0 15px;

  &-wrap {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  &-search {
    @include input-primary;
    text-align: center;
    margin: 5px 5px 5px 5px;
    padding: 3px;
    box-sizing: border-box;
    width: 90%;
    max-width: 150px;
    font-size: 14px;
  }
}

.filters-sidebar-checkbox {
  &-label {
    display: flex;
    gap: 3px;
    align-items: center;
  }

  &-text {
    padding-bottom: 1px;
  }
}

.filters-counter {
  font-style: italic;
  color: var(--medium-grey);
  font-size: 14px;
}

.filters-button-section {
  position: fixed;
  inset: auto 0 0 0;
  text-align: center;
}

.accept-filters-button {
  &-wrapper {
    width: 100%;
    position: sticky;
    bottom: 10px;
    text-align: center;
  }

  @include button-primary;
  margin: 10px 0 0 0;
  padding: 10px;
  -webkit-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  -moz-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
}

.filter-missing {
  text-align: center;
  font-style: italic;

  &-link {
    text-decoration: underline;
    cursor: pointer;
  }
}
</style>

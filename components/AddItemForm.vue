<template>
  <form class="filters-form" @submit.prevent="submitForm">
    Tytuł<input v-model="itemTitle" type="text" /> Opis<textarea
      v-model="itemDescription"
    ></textarea>
    Cena <input v-model="price" type="number" name="price" id="price" />
    <LocationInput @place-changed="placeChanged" />
    <div
      class="filters-container"
      v-for="(filter, index) in filters"
      :key="index"
    >
      <label :for="filter.name">
        <h5 class="filter-label">{{ filter.label }}</h5>
      </label>
      <select
        class="option-select"
        v-model="itemFiltersData[filter.name]"
        :name="filter.name"
        :id="filter.name"
      >
        <option v-for="option in filter.options" :value="option.name">
          {{ option.label }}
        </option>
      </select>
    </div>
    <button class="submit-button" type="submit">Submit</button>
  </form>
</template>

<script setup lang="ts">
import {
  collection,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
} from 'firebase/firestore';

const { user } = useUser();
console.log(user);

const filters = useState<Filter[]>('filters');
const itemFiltersData = ref({} as ItemData);
const itemTitle = ref();
const itemDescription = ref();
const price = ref();
const address = ref();
const transFilter = ref([]);

const placeChanged = (place) => {
  address.value = {
    address: place.address_components,
    lat: place.geometry.location.lat(),
    lng: place.geometry.location.lng(),
  };
};

watch(itemFiltersData.value, () => {
  transFilter.value = Object.keys(itemFiltersData.value).map((key) => ({
    name: key,
    selected: itemFiltersData.value[key],
  }));
});

const submitForm = async () => {
  const { $firestore } = useNuxtApp();
  const colRef = collection($firestore, 'guitars');

  // TEMP for adding sample products
  // const products = useState('products');
  // products.value.forEach(async (product) => {
  //   await addDoc(colRef, product);
  // });

  await addDoc(colRef, {
    filters: transFilter.value,
    name: itemTitle.value,
    description: itemDescription.value,
    price: {
      amount: price.value,
      currency: 'PLN',
    },
    userId: user.value.uid,
    location: address.value,
    createdAt: Date.now(),
  });

  // const data = await $fetch('/api/hello');
  // console.log(data);
};
</script>

<style lang="scss">
.filters-form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.filter-label {
  margin: 15px 0 10px 0;
}

.filters-container {
  flex-grow: 1;
  flex-basis: 300px;
}

.option-select {
  padding: 7px;
  border-radius: 6px;
  font-size: 16px;
  background: white;
  border: 2px solid transparent;
  height: 36px;
  width: 100%;
  box-shadow:
    0 0 0 1px #dddddd,
    0 2px 4px 0 rgb(0 0 0 / 7%),
    0 1px 1.5px 0 rgb(0 0 0 / 5%);

  &:focus {
    border: 1px solid var(--accent-color);
    border-radius: 4px;
  }
}

.submit-button {
  @include button-primary;
  width: 100%;
  height: 40px;
  margin: 25px 0 0 0;
}
</style>

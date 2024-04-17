<template>
  <form class="filters-form" @submit.prevent="submitForm">
    Tytuł<input v-model="itemTitle" type="text" /> Opis<textarea
      v-model="itemDescription"
    ></textarea>
    Cena <input v-model="price" type="number" name="price" id="price" />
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

const submitForm = async () => {
  const { $firestore } = useNuxtApp();
  const colRef = collection($firestore, 'guitars');

  const transformedFilters = [itemFiltersData.value].map((obj) => {
    const key = Object.keys(obj)[0]; // Get the key of the first (and only) property in the object
    const value = obj[key]; // Get the value associated with that key
    return { name: key, selected: value }; // Return a new object with the desired structure
  });

  // TEMP for adding sample products
  // const products = useState('products');
  // products.value.forEach(async (product) => {
  //   await addDoc(colRef, product);
  // });

  await addDoc(colRef, {
    filters: transformedFilters,
    name: itemTitle.value,
    description: itemDescription.value,
    price: {
      amount: price.value,
      currency: 'PLN',
    },
    userId: user.value.uid,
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

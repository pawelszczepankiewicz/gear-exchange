<template>
  <form class="filters-form" @submit.prevent="submitForm">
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
        v-model="itemData[filter.name]"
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
import { collection, getDoc, getDocs, setDoc, doc } from 'firebase/firestore';

const filters = useState<Filter[]>('filters');
const itemData = ref({} as ItemData);

const submitForm = async () => {
  // const nuxtApp = useNuxtApp();

  // await setDoc(doc(nuxtApp.$firestore, 'products', 'LA'), {
  //   name: 'Los Angeles',
  //   state: 'CA',
  //   country: 'USA',
  // });

  // const docsss = await getDocs(collection(nuxtApp.$firestore, 'products'));
  // docsss.docs.forEach((element) => {
  //   console.log(element.data(), element.id);
  // });

  const data = await $fetch('/api/hello');
  console.log(data);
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

<template>
  <form class="filters-form" @submit.prevent="submitForm">
    <div class="product-name">
      <h5>Tytuł</h5>
      <input
        class="main-input"
        v-model="itemTitle"
        type="text"
        maxlength="100"
        required
      />
    </div>
    <div class="product-price-select">
      <h5>Cena</h5>
      <input
        class="main-input"
        v-model="price"
        type="number"
        name="price"
        id="price"
        required
        :max="100000"
      />
    </div>
    <div class="product-description-add">
      <label for="product-description">
        <h5>Opis</h5>
      </label>
      <textarea
        class="description-input"
        v-model="itemDescription"
        name="product-description"
        maxlength="1000"
      ></textarea>
    </div>
    <!-- <div class="location-input">
      <h5>Lokalizacja</h5>
      <LocationInput
        class="main-input location-input"
        @place-changed="placeChanged"
      />
    </div>
    <InfoText>Tylko miejscowość będzie wyświetlana na ogłoszeniu</InfoText>
    <div class="images-add-section">
      <h5>Dodaj zdjęcia</h5>
      <AddImage class="add-image" @images-uploaded="setImages" />
    </div> -->
    <InfoText
      >Uzupełnij tylko filtry, które dotyczą Twojej gitary. Im więcej informacji
      dodasz tym łatwiej będzie ją znaleźć.</InfoText
    >
    <div class="filters-container" v-for="filter in filters" :key="filter.id">
      <label :for="filter.name">
        <h5 class="filter-label">{{ filter.label }}</h5>
      </label>
      <select
        class="option-select"
        v-model="itemFiltersData[filter.name]"
        :name="filter.name"
        :id="filter.name"
        @change="updateFilters"
      >
        <option v-for="option in filter.options" :value="option.name">
          {{ option.label }}
        </option>
      </select>
    </div>
    <div class="owners-details">
      <div class="owners-name">
        <h5>Imię na ogłoszeniu</h5>
        <input class="main-input" v-model="ownersName" type="text" required />
      </div>
      <div class="owners-name">
        <h5>Telefon</h5>
        <input
          class="main-input"
          v-model="ownersNumber"
          type="tel"
          pattern="[0-9]{3}[0-9]{3}[0-9]{3}"
          required
        />
      </div>
    </div>
    <button class="submit-button" type="submit">Edytuj</button>
  </form>
</template>

<script setup lang="ts">
const props = defineProps({
  product: {
    required: true,
  },
});

const { user } = useUser();
const filters = useState<Filter[]>('filters');

const transformFiltersBack = (transformedFilters) => {
  const originalFilters = [];
  for (const item of transformedFilters) {
    originalFilters[item.name] = item.selected;
  }
  return originalFilters;
};

const itemFiltersData = ref(transformFiltersBack(props.product.filters));
const itemTitle = ref(props.product.name);
const itemDescription = ref(props.product.description);
const price = ref(props.product.price.amount);
// const address = ref(props.product.location);
const ownersName = ref(props.product.owner.name);
const ownersNumber = ref(props.product.owner.number);
const transFilter = ref(props.product.filters);
// const images = ref([]);

const emit = defineEmits(['editComplete', 'cancel']);

// const placeChanged = (place) => {
//   address.value = {
//     address: place.address_components,
//     lat: place.geometry.location.lat(),
//     lng: place.geometry.location.lng(),
//   };
// };

// const setImages = (uploadedImages) => {
//   images.value = uploadedImages;
// };

const updateFilters = () => {
  console.log('watcher trig');

  transFilter.value = Object.keys(itemFiltersData.value).map((key) => ({
    name: key,
    selected: itemFiltersData.value[key],
  }));
};

const submitForm = () => {
  if (!user) return;

  //   const imageUrls = images.value.map((image) => {
  //     return { url: image.url, path: `images/${user.value.uid}/${image.name}` };
  //   });
  console.log('trans fil ', transFilter.value);

  emit('editComplete', {
    filters: transFilter.value,
    name: itemTitle.value.slice(0, 150),
    description: itemDescription.value.slice(0, 1500) || '',
    price: {
      amount: price.value,
      currency: 'PLN',
    },
    userId: user.value.uid,
    // location: address.value,
    createdAt: Date.now(),
    // images: imageUrls,
    owner: {
      name: ownersName.value,
      number: ownersNumber.value,
    },
  });
};
</script>

<style lang="scss" scoped>
h5 {
  margin: 10px 0 10px 0;
}

.filters-form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 10px;
}

.product-name,
.owners-name {
  flex-grow: 1;
}

.owners-details {
  flex-basis: 100%;
}

.product-price-select {
  flex-grow: 1;
}

.product-description-add {
  flex-basis: 100%;
}

.images-add-section {
  flex-basis: 100%;
}

.main-input {
  @include input-primary;
}

.location-input {
  width: 98.5%;
}

.description-input {
  @include input-primary;
  width: 97%;
}

.filter-label {
  margin: 15px 0 10px 0;
}

.filters-container {
  flex-grow: 1;
  flex-basis: 300px;
}

.option-select {
  @include input-primary;

  height: 36px;
  width: 100%;
}

.submit-button {
  @include button-primary;
  width: 100%;
  height: 40px;
  margin: 25px 0 0 0;
}
</style>

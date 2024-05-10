<template>
  <form class="filters-form" @submit.prevent="submitForm">
    <div class="owners-details">
      <div class="product-name">
        <h5>Tytuł oferty *</h5>
        <input
          class="main-input"
          v-model="itemTitle"
          type="text"
          maxlength="100"
          required
        />
      </div>
      <div class="product-price-select">
        <h5>Cena *</h5>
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
      <div class="owners-name">
        <h5>Imię na ogłoszeniu *</h5>
        <input class="main-input" v-model="ownersName" type="text" required />
      </div>
      <div class="owners-phone">
        <h5>Telefon *</h5>
        <input
          class="main-input"
          v-model="ownersNumber"
          type="tel"
          pattern="[0-9]{3}[0-9]{3}[0-9]{3}"
          required
        />
      </div>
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
    <div class="location-input">
      <h5>Lokalizacja *</h5>
      <LocationInput
        class="main-input location-input"
        @place-changed="placeChanged"
      />
      <p v-if="!isLocationCorrect">⚠️ Wprowadź poprawną lokalizację</p>
    </div>
    <p class="required-text">* wymagane</p>
    <div class="images-add-section">
      <h5>Dodaj zdjęcia (kliknij by ustawić jako główne)</h5>
      <AddImage class="add-image" @images-uploaded="setImages" />
    </div>
    <InfoText
      >Uzupełnij tylko filtry, które dotyczą Twojej gitary. Im więcej informacji
      dodasz tym łatwiej będzie ją znaleźć. Pozostałe filtry pozostaw
      puste.</InfoText
    >
    <div class="filters-container" v-for="filter in filters" :key="filter.id">
      <label class="filter-label-wrapper" :for="filter.name">
        <h5 class="filter-label">{{ filter.label }}</h5>
        <InfoHover :filter="filter" />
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
    <button class="submit-button" type="submit">Dodaj</button>
  </form>
</template>

<script setup lang="ts">
import { collection, addDoc } from 'firebase/firestore';

const { user } = useUser();
const filters = useState<Filter[]>('filters');
const itemFiltersData = ref({} as ItemData);
const itemTitle = ref();
const itemDescription = ref();
const price = ref();
const address = ref();
const ownersName = ref();
const ownersNumber = ref();
const transFilter = ref([]);
const isLocationCorrect = ref(true);
const images = ref([]);

const placeChanged = (place) => {
  if (place?.address_components) {
    isLocationCorrect.value = true;
  } else {
    isLocationCorrect.value = false;
    return;
  }

  address.value = {
    address: place.address_components,
    lat: place.geometry.location.lat(),
    lng: place.geometry.location.lng(),
  };
};

const setImages = (uploadedImages) => {
  const mappedImages = uploadedImages.map((image, index) => {
    return { ...image, order: index };
  });

  images.value = mappedImages;
};

watch(itemFiltersData.value, () => {
  transFilter.value = Object.keys(itemFiltersData.value).map((key) => ({
    name: key,
    selected: itemFiltersData.value[key],
  }));
});

function setMissingFiltersToOther(possibleFilters, userSelectedFilters) {
  // Iterate over possible filters
  possibleFilters.forEach((possibleFilter) => {
    // Check if the filter is not already selected by the user
    const filterExists = userSelectedFilters.some(
      (userFilter) => userFilter.name === possibleFilter.name
    );

    // If the filter doesn't exist, add it with the value set to 'other'
    if (!filterExists) {
      userSelectedFilters.push({
        name: possibleFilter.name,
        selected: 'other',
      });
    }
  });
}

const submitForm = async () => {
  if (!user) return;

  if (!address.value?.address) {
    isLocationCorrect.value = false;
    return;
  } else {
    isLocationCorrect.value = true;
  }

  const { $firestore } = useNuxtApp();
  const colRef = collection($firestore, 'guitars');

  const imageUrls = images.value.map((image) => {
    return {
      url: image.url,
      path: `images/${user.value.uid}/${image.name}`,
      order: image.order,
    };
  });

  setMissingFiltersToOther(filters.value, transFilter.value);
  try {
    await addDoc(colRef, {
      filters: transFilter.value,
      name: itemTitle.value.slice(0, 150),
      description: itemDescription.value?.slice(0, 1500) || '',
      price: {
        amount: price.value,
        currency: 'PLN',
      },
      userId: user.value.uid,
      location: address.value,
      createdAt: Date.now(),
      images: imageUrls,
      owner: {
        name: ownersName.value,
        number: ownersNumber.value,
      },
      archived: false,
    });

    const addItemModalVisible = useState('addItemModalVisible');
    addItemModalVisible.value = false;
    window.location.reload();
  } catch (error) {
    console.error('Error adding document to Firestore');
  }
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
.owners-name,
.owners-phone {
  flex-grow: 1;
}

.owners-details {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.product-price-select {
  flex-grow: 1;
}

.product-description-add {
  flex-basis: 100%;
}

.required-text {
  width: 100%;
  margin: 0;
  text-align: right;
  font-size: 14px;
  font-style: italic;
}

.images-add-section {
  flex-basis: 100%;
}

.main-input {
  @include input-primary;
  width: 100%;
  box-sizing: border-box;
}

.location-input {
  width: 100%;
  box-sizing: border-box;
}

.description-input {
  @include input-primary;
  width: 100%;
  box-sizing: border-box;
}

.filter-label {
  &-wrapper {
    display: flex;
    align-items: center;
  }

  display: inline-block;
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

<template>
  <form class="filters-form" @submit.prevent="submitForm">
    <div class="owners-details">
      <div class="product-name">
        <h5>{{ $t('offerTitle') }} *</h5>
        <input
          class="main-input"
          v-model="itemTitle"
          type="text"
          maxlength="100"
          required
        />
      </div>
      <div class="product-price-select">
        <h5>{{ $t('offerPrice') }} *</h5>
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
        <h5>{{ $t('offerName') }} *</h5>
        <input class="main-input" v-model="ownersName" type="text" required />
      </div>
      <div class="owners-phone">
        <h5>{{ $t('offerPhone') }}</h5>
        <input
          class="main-input"
          v-model="ownersNumber"
          type="tel"
          pattern="[0-9]{3}[0-9]{3}[0-9]{3}"
          maxlength="9"
        />
      </div>
    </div>
    <div class="product-description-add">
      <label for="product-description">
        <h5>{{ $t('offerDescription') }}</h5>
      </label>
      <textarea
        class="description-input"
        v-model="itemDescription"
        name="product-description"
        maxlength="1000"
        rows="5"
      ></textarea>
    </div>
    <div class="location-input">
      <h5>{{ $t('offerLocation') }} *</h5>
      <LocationInput
        class="main-input location-input"
        @place-changed="placeChanged"
      />
      <p v-if="!isLocationCorrect">{{ $t('offerLocationError') }}</p>
    </div>
    <p class="required-text">* {{ $t('required') }}</p>
    <div class="images-add-section">
      <h5>{{ $t('offerAddImages') }}</h5>
      <AddImage class="add-image" @images-uploaded="setImagesFiles" />
    </div>
    <InfoText>{{ $t('offerFiltersInfo') }}</InfoText>
    <input
      class="main-input ai-suggestion-input"
      v-model="guitarModel"
      type="text"
      maxlength="100"
      :placeholder="$t('inputModelToUseAi')"
    />
    <div class="filters-container" v-for="filter in filters" :key="filter.id">
      <label class="filter-label-wrapper" :for="filter.name">
        <h5 class="filter-label">{{ filter.label[locale] }}</h5>
        <InfoHover :filter="filter" />
        <FiltersHelper
          :filter="filter"
          :guitar-model="guitarModel"
          @ai-filters="(data) => setAiFilter(data, filter)"
        />
      </label>
      <select
        class="option-select"
        v-model="itemFiltersData[filter.name]"
        :name="filter.name"
        :id="filter.name"
      >
        <option v-for="option in filter.options" :value="option.name">
          {{ option.label[locale] }}
        </option>
      </select>
    </div>
    <button class="submit-button" type="submit">{{ $t('add') }}</button>
  </form>
</template>

<script setup lang="ts">
import { collection, addDoc } from 'firebase/firestore';

const { locale } = useI18n();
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
const guitarModel = ref('');
const tempFailsList = ref('');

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

const setImagesFiles = (files) => {
  tempFailsList.value = files;
};

watch(itemFiltersData.value, () => {
  transFilter.value = Object.keys(itemFiltersData.value).map((key) => ({
    name: key,
    selected: itemFiltersData.value[key],
  }));
});

const setAiFilter = (data, filter) => {
  if (!!filter.options.find((option) => option.name == data.selected)) {
    itemFiltersData.value[data.name] = data.selected;
  } else {
    itemFiltersData.value[data.name] = filter.options[0].name;
  }
};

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

const uploadImagesToFb = async () => {
  if (!tempFailsList.value || tempFailsList.value.length === 0) return;
  return await uploadFilesToDatabase(tempFailsList.value);
};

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

  const newImages = await uploadImagesToFb();

  const imageUrls = newImages.map((image, index) => {
    return {
      url: image.url,
      path: `images/${user.value.uid}/${image.name}`,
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
        number: ownersNumber?.value || null,
      },
      archived: false,
    });

    const addItemModalVisible = useState('addItemModalVisible');
    addItemModalVisible.value = false;
    window.location.reload();
  } catch (error) {
    console.error('Error adding document to Firestore', error);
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

.ai-suggestion-input {
  font-size: 12px;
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

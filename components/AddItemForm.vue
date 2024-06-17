<template>
  <form class="filters-form" @submit.prevent="submitForm">
    <div class="owners-details">
      <div class="product-name">
        <h4>{{ $t('offerTitle') }} *</h4>
        <input
          class="main-input"
          v-model="itemTitle"
          type="text"
          maxlength="100"
          required
          @keydown.enter.prevent
        />
      </div>
      <div class="product-price-select">
        <h4>{{ $t('offerPrice') }} *</h4>
        <input
          class="main-input"
          v-model="price"
          type="number"
          name="price"
          id="price"
          required
          :max="100000"
          @keydown.enter.prevent
        />
      </div>
      <div class="owners-name">
        <h4>{{ $t('offerName') }} *</h4>
        <input
          class="main-input"
          v-model="ownersName"
          type="text"
          required
          @keydown.enter.prevent
        />
      </div>
      <div class="owners-phone">
        <h4>{{ $t('offerPhone') }}</h4>
        <input
          class="main-input"
          v-model="ownersNumber"
          type="tel"
          pattern="[0-9]{3}[0-9]{3}[0-9]{3}"
          maxlength="9"
          @keydown.enter.prevent
        />
      </div>
    </div>
    <div class="product-description-add">
      <label for="product-description">
        <h4>{{ $t('offerDescription') }}</h4>
      </label>
      <p class="product-description-hint">{{ $t('descriptionHint') }}</p>
      <textarea
        class="description-input"
        v-model="itemDescription"
        name="product-description"
        maxlength="1000"
        rows="5"
      ></textarea>
    </div>
    <div class="location-input">
      <h4>{{ $t('offerLocation') }} *</h4>
      <LocationInput
        class="main-input location-input"
        @place-changed="placeChanged"
        @keydown.enter.prevent
      />
      <div v-if="address" class="selected-location">
        <span v-for="(item, index) in address.address" :key="index">
          {{ item.short_name
          }}{{ index !== address.address.length - 1 ? ', ' : '' }}
        </span>
      </div>
      <p v-if="!isLocationCorrect">{{ $t('offerLocationError') }}</p>
    </div>
    <p class="required-text">* {{ $t('required') }}</p>
    <div class="images-add-section">
      <h4>{{ $t('offerAddImages') }}</h4>
      <AddImage class="add-image" @images-uploaded="setImagesFiles" />
    </div>
    <h4>{{ $t('guitarParameters') }}</h4>
    <InfoText>{{ $t('offerFiltersInfo') }}</InfoText>
    <input
      v-if="isGuitarNameEditMode"
      class="main-input ai-suggestion-input"
      v-model="guitarModel"
      type="text"
      maxlength="100"
      :placeholder="$t('inputModelToUseAi')"
      @keydown.enter.prevent="
        guitarModel ? (isGuitarNameEditMode = false) : () => {}
      "
      @blur="guitarModel ? (isGuitarNameEditMode = false) : () => {}"
    />
    <div class="ai-suggestion-output" v-else>
      <p class="ai-suggestion-output-text" @click="isGuitarNameEditMode = true">
        {{ guitarModel }} <span class="ai-suggestion-output-edit"></span>
      </p>
      <span class="ai-suggestion-output-icon"></span> {{ $t('aiAvaiable') }}
    </div>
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
    <button v-if="!isFormSubmitting" class="submit-button" type="submit">
      {{ $t('add') }}
    </button>
    <LoadSpinner class="add-from-load-spinner" v-else />
  </form>
</template>

<script setup lang="ts">
import { collection, addDoc } from 'firebase/firestore';

const { locale } = useI18n();
const { user } = useUser();
const filters = useState<Filter[]>('filters');
const itemFiltersData = ref({} as ItemData);
const stateSelectedFilters = useState('stateSelectedFilters');
const itemTitle = useState('itemTitle');
const itemDescription = useState('itemDescription');
const price = useState('price');
const address = ref();
const ownersName = useState('ownersName');
const ownersNumber = useState('ownersNumber');
const transFilter = ref([]);
const isLocationCorrect = ref(true);
const guitarModel = ref('');
const tempFailsList = ref('');
const isFormSubmitting = ref(false);
const isGuitarNameEditMode = ref(true);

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

  stateSelectedFilters.value = itemFiltersData.value;
});

onMounted(() => {
  if (stateSelectedFilters.value) {
    itemFiltersData.value = stateSelectedFilters.value;
  }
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

  isFormSubmitting.value = true;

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
    isFormSubmitting.value = false;
    stateSelectedFilters.value = {};
    window.location.reload();
  } catch (error) {
    console.error('Error adding document to Firestore', error);
  }
};
</script>

<style lang="scss" scoped>
h4 {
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

.product-description {
  &-add {
    flex-basis: 100%;
  }

  &-hint {
    margin: 0 0 10px 0;
    font-style: italic;
    font-size: 14px;
  }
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

.selected-location {
  font-size: 14px;
  font-weight: 600;
  font-style: italic;
  margin: 10px 10px 0 10px;
}

.ai-suggestion-input {
  font-size: 12px;
}

.ai-suggestion-output {
  flex: 0 0 100%;
  box-shadow: none;
  display: flex;
  align-items: center;
  gap: 10px;
  font-style: italic;

  &-text {
    border: 1px dashed var(--text-color);
    border-radius: 10px;
    margin: 0;
    padding: 5px 10px;
    display: inline-block;
  }

  &-edit {
    background-image: url('@/assets/icons/edit-pen-icon.svg');
    filter: invert(var(--invert-value));
    background-repeat: no-repeat;
    background-position: center;
    width: 13px;
    height: 13px;
    display: inline-block;
    cursor: pointer;
    margin-left: 5px;
  }

  &-icon {
    background-image: url('@/assets/icons/artificial-intelligence-ai-chip-icon.svg');
    filter: invert(var(--invert-value));
    width: 20px;
    height: 20px;
    display: inline-block;
  }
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

.add-from-load-spinner {
  flex: 0 0 100%;
  margin: 10px 0 5px 0;
}
</style>

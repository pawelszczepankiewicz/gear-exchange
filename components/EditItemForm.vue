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
        />
      </div>
      <div class="owners-name">
        <h4>{{ $t('offerName') }} *</h4>
        <input class="main-input" v-model="ownersName" type="text" required />
      </div>
      <div class="owners-phone">
        <h4>{{ $t('offerPhone') }}</h4>
        <input
          class="main-input"
          v-model="ownersNumber"
          type="tel"
          pattern="[0-9]{3}[0-9]{3}[0-9]{3}"
        />
      </div>
    </div>
    <p class="required-text">* {{ $t('required') }}</p>
    <div class="product-description-add">
      <label for="product-description">
        <h4>{{ $t('offerDescription') }}</h4>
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
      <h4>{{ $t('offerLocation') }} *</h4>
      <LocationInput
        class="main-input location-input"
        @place-changed="placeChanged"
        :current-location="currentLocation"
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
    <div class="images-add-section">
      <h4>{{ $t('offerAddImages') }}</h4>
      <AddImage class="add-image" @images-uploaded="setImagesFiles" />
      <ExistingImage
        class="add-image"
        :existing-images="existingImages"
        @imagesChanged="existingImagesChanged"
      />
    </div>
    <h4>{{ $t('guitarParameters') }}</h4>
    <InfoText>{{ $t('offerFiltersInfo') }}</InfoText>
    <div class="filters-container" v-for="filter in filters" :key="filter.id">
      <label :for="filter.name">
        <h5 class="filter-label">{{ filter.label[locale] }}</h5>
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
      {{ $t('ready') }}
    </button>
    <LoadSpinner class="add-from-load-spinner" v-else />
  </form>
</template>

<script setup lang="ts">
const props = defineProps({
  product: {
    required: true,
  },
});

const { locale } = useI18n();
const { user } = useUser();

const emit = defineEmits(['editComplete', 'cancel']);

const isFormSubmitting = ref(false);

const filters = useState<Filter[]>('filters');
const address = ref();
const isLocationCorrect = ref(true);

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

const originalFilters = computed(() => {
  const originalFilters = [];
  for (const item of props.product.filters) {
    originalFilters[item.name] = item.selected;
  }
  return originalFilters;
});

const itemFiltersData = ref(originalFilters.value as ItemData);
const itemTitle = ref(props.product.name);
const itemDescription = ref(props.product.description);
const price = ref(props.product.price.amount);
const ownersName = ref(props.product.owner.name);
const ownersNumber = ref(props.product.owner.number);
const existingImages = ref(props.product.images);
const currentLocation = ref(props.product.location);
const tempFailsList = ref('');

const setImagesFiles = (files) => {
  tempFailsList.value = files;
};

const existingImagesChanged = (images) => {
  existingImages.value = images;
};

const uploadImagesToFb = async () => {
  if (!tempFailsList.value || tempFailsList.value.length === 0) return;
  return await uploadFilesToDatabase(tempFailsList.value);
};

const submitForm = async () => {
  if (!user) return;

  isFormSubmitting.value = true;

  const newLocation = address.value ?? props.product.location;

  if (!newLocation) {
    isLocationCorrect.value = false;
    isFormSubmitting.value = false;
    return;
  } else {
    isLocationCorrect.value = true;
  }

  try {
    const newImages = await uploadImagesToFb();

    // Now it will raplece existing images
    const imageUrls = newImages
      ? newImages.map((image, index) => {
          return {
            url: image.url,
            path: `images/${user.value.uid}/${image.name}`,
          };
        })
      : [];

    const combinedImages = [...existingImages.value, ...imageUrls];

    emit('editComplete', {
      filters: Object.keys(itemFiltersData.value).map((key) => ({
        name: key,
        selected: itemFiltersData.value[key],
      })),
      name: itemTitle.value.slice(0, 150),
      description: itemDescription.value.slice(0, 1500) || '',
      price: {
        amount: price.value,
        currency: 'PLN',
      },
      userId: user.value.uid,
      location: newLocation,
      images: combinedImages,
      owner: {
        name: ownersName.value,
        number: ownersNumber.value,
      },
    });

    isFormSubmitting.value = false;
  } catch (error) {
    console.log('Error submiting form');
    isFormSubmitting.value = false;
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

.owners-details {
  flex-basis: 100%;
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

.selected-location {
  font-size: 14px;
  font-weight: 600;
  font-style: italic;
  margin: 10px 10px 0 10px;
}

.description-input {
  @include input-primary;
  width: 100%;
  box-sizing: border-box;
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

.add-from-load-spinner {
  flex: 0 0 100%;
  margin: 10px 0 5px 0;
}
</style>

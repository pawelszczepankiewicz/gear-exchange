<template>
  <div class="product-card">
    <div class="image-wrapper">
      <img
        class="product-image"
        :src="`https://picsum.photos/seed/${seed + 1}/500`"
        alt="Guitar"
      />
    </div>
    <div class="product-description">
      <div class="product-title">{{ product.name }}</div>
      <div class="product-price">
        {{ product.price.amount + product.price.currency }}
      </div>
      <div class="product-specs">
        {{ product.description }}
        <ul class="product-filters">
          <li class="product-filters-items" v-for="filter in product.filters">
            {{ getFilterName(filter) }}
          </li>
        </ul>
      </div>
      <div class="product-owner">Użytkownik: {{ product.userId }}</div>
      <div class="product-city">Lokalizacja: {{ getCity(product) }}</div>
      <div class="product-creation-date">
        Data dodania: {{ getCreatedDate(product) }}
      </div>
      <div>Odlełość: {{ getLocation }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
const filters = useState<Filter[]>('filters');
const location = useState('location');

const getLocation = computed(() => {
  if (location.value?.lat && location.value?.lng) {
    return calculateDistance(
      location.value.lat,
      location.value.lng,
      52.2338366,
      21.0213908
    );
  } else {
    return 'wybierz lokalizację by wyświetlić...';
  }
});

const getFilterName = (selectedFilter: SelectedFilter) => {
  const selectedFilterData = filters.value.find(
    (item) => item.name == selectedFilter.name
  );
  const selectedFilterValue = selectedFilterData?.options.find(
    (option) => option.name == selectedFilter.selected
  );

  return selectedFilterData?.label + ': ' + selectedFilterValue?.label;
};

const getCity = (product) => {
  if (product.location) {
    return product.location.address.find((addresElement) =>
      addresElement.types.find((type) => type == 'locality')
    ).long_name;
  } else {
    return 'none';
  }
};

const getCreatedDate = (product) => {
  if (product.createdAt) {
    const options = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'Europe/Warsaw',
    };
    return new Intl.DateTimeFormat('pl-PL', options).format(product.createdAt);
  } else {
    return 'none';
  }
};

const props = defineProps({
  seed: {
    type: Number,
    required: true,
  },
  product: {
    type: Object,
    required: true,
  },
});
</script>

<style>
.product-card {
  color: var(--dark-color);
  flex-grow: 1;
  padding: 10px;
  margin: 10px;
  max-width: 400px;
  border-radius: 25px;
  -webkit-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  -moz-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
}

.product-image {
  max-width: 100%;
  border-radius: 25px;
}

.product-price {
  display: inline-block;
  border: 2px solid var(--dark-color);
  border-radius: 10px;
  padding: 5px 10px;
  margin-bottom: 10px;
  font-weight: 700;
  font-size: 20px;
}

.product-title {
  margin-bottom: 10px;
  font-size: 20px;
  font-weight: 600;
}

.product-description {
  padding: 20px;
}

.product-filters {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.product-filters-items {
  border: 1px solid var(--dark-color);
  border-radius: 10px;
  padding: 5px;
  font-size: 12px;
}

.product-city,
.product-creation-date,
.product-owner {
  color: var(--medium-grey);
}
</style>

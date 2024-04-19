<template>
  <div class="product-card">
    <div class="image-wrapper">
      <SwiperComponent :images="product.images" />
      <img
        class="product-image"
        :src="
          product.images
            ? product.images[0]
            : `https://picsum.photos/seed/${seed + 1}/500`
        "
        :alt="product.name"
      />
    </div>
    <div class="product-description">
      <div class="product-title">{{ product.name }}</div>
      <div class="product-price">
        {{ product.price.amount + getCurrency(product.price.currency) }}
      </div>
      <div class="product-specs">
        {{ product.description }}
        <ul class="product-filters">
          <li class="product-filters-items" v-for="filter in product.filters">
            {{ getFilterName(filter) }}
          </li>
        </ul>
      </div>
      <div class="additional-data">
        <div class="product-owner">
          <p class="icon icon-owner"></p>
          Użytkownik: {{ product.userName ?? 'Anonim' }}
        </div>
        <div class="product-city">
          <p class="icon icon-city"></p>
          Lokalizacja: {{ getCity(product) }}
        </div>
        <div class="product-creation-date">
          <p class="icon icon-date"></p>
          Data dodania: {{ getCreatedDate(product) }}
        </div>
        <div class="product-distance">
          <p class="icon icon-distance"></p>
          Odlełość: {{ getLocation }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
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

const filters = useState('filters');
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
  if (!filters.value) return;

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
    return 'Brak';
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
    return 'Brak';
  }
};
</script>

<style lang="scss" scoped>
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

.image-wrapper {
  max-height: 1000px;
  overflow: hidden;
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

.additional-data {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.product-city,
.product-creation-date,
.product-owner,
.product-distance {
  color: var(--dark-grey);
  display: flex;
  gap: 10px;
  align-items: center;
}

.icon {
  width: 20px;
  height: 20px;
  margin: 0;
  background-repeat: no-repeat;
  background-position: center;

  &-owner {
    background-image: url('@/assets/icons/id-card-line-icon.svg');
  }
  &-city {
    background-image: url('@/assets/icons/maps-pin-line-icon.svg');
  }
  &-date {
    background-image: url('@/assets/icons/calendar-plus-line-icon.svg');
  }
  &-distance {
    background-image: url('@/assets/icons/road-route-map-icon.svg');
  }
}
</style>

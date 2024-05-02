<template>
  <div class="additional-data">
    <div class="product-owner">
      <p class="icon icon-owner"></p>
      Użytkownik:<span class="bold-text"
        >{{ product.owner?.name ?? 'Anonim' }}
      </span>
    </div>
    <div class="product-city">
      <p class="icon icon-city"></p>
      Lokalizacja:<span class="bold-text">{{ getCity(product) }}</span>
    </div>
    <div class="product-creation-date">
      <p class="icon icon-date"></p>
      Data dodania:<span class="bold-text">{{ getCreatedDate(product) }}</span>
    </div>
    <div class="product-distance">
      <p class="icon icon-distance"></p>
      Odległość:<span class="product-distance-text">{{ getLocation }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});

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

const location = useState('location');

const getLocation = computed(() => {
  if (location.value?.lat && location.value?.lng) {
    const distance = calculateDistance(
      location.value.lat,
      location.value.lng,

      //TODO hardcoded
      props.product.location.lat,
      props.product.location.lng
    );

    if (distance < 2) {
      return 'oferta w pobliżu!';
    } else {
      return distance + ' km';
    }

    return;
  } else {
    return 'wybierz lokalizację...';
  }
});
</script>

<style lang="scss" scoped>
.additional-data {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 15px;
  font-size: 14px;
}

.product-city,
.product-creation-date,
.product-owner,
.product-distance {
  color: var(--dark-grey);
  display: flex;
  gap: 5px;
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

.product-distance-text {
  color: var(--medium-grey);
  font-style: italic;
}

.bold-text {
  font-weight: 600;
}
</style>

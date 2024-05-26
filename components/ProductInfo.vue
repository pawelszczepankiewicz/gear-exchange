<template>
  <div class="additional-data">
    <div class="product-owner">
      <p class="icon icon-owner"></p>
      {{ $t('productName')
      }}<span class="bold-text">{{ product.owner?.name ?? 'Anonim' }} </span>
    </div>
    <div class="product-city">
      <p class="icon icon-city"></p>
      {{ $t('productLocation')
      }}<span class="bold-text">{{ getCity(product) }}</span>
    </div>
    <div class="product-creation-date">
      <p class="icon icon-date"></p>
      {{ $t('productDate') }}<span class="bold-text">{{ createdDate }}</span>
    </div>
    <div class="product-distance">
      <p class="icon icon-distance"></p>
      {{ $t('productDistance')
      }}<span class="product-distance-text">{{ getLocation }}</span>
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

const { t, locale } = useI18n();

const localeCode = computed(() => {
  return locale.value
    ? locale.value + '-' + locale.value.toUpperCase()
    : 'en-EN';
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

const createdDate = computed(() => {
  if (props.product.createdAt) {
    const options = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'Europe/Warsaw',
    };
    return new Intl.DateTimeFormat(localeCode.value, options).format(
      props.product.createdAt
    );
  } else {
    return '-';
  }
});

const location = useState('location');

const getLocation = computed(() => {
  if (location.value?.lat && location.value?.lng) {
    const distance = calculateDistance(
      location.value.lat,
      location.value.lng,
      props.product.location.lat,
      props.product.location.lng
    );

    if (distance < 2) {
      return t('offerNearby');
    } else {
      return distance + ' km';
    }

    return;
  } else {
    return t('chooseLocation');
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
    filter: invert(var(--invert-value));
  }
  &-city {
    background-image: url('@/assets/icons/maps-pin-line-icon.svg');
    filter: invert(var(--invert-value));
  }
  &-date {
    background-image: url('@/assets/icons/calendar-plus-line-icon.svg');
    filter: invert(var(--invert-value));
  }
  &-distance {
    background-image: url('@/assets/icons/road-route-map-icon.svg');
    filter: invert(var(--invert-value));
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

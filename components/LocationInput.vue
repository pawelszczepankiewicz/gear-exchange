<template>
  <input
    type="text"
    id="autocomplete"
    :placeholder="$t('findCity')"
    ref="streeRef"
    required
    v-model="selectedLocation"
    @blur="emit('placeChanged', null)"
  />
</template>

<script setup lang="ts">
const streeRef = ref();
let autocomplete;

const props = defineProps({
  currentLocation: {
    type: Object,
  },
});

const selectedLocation = ref('');

if (props.currentLocation) {
  const city = props.currentLocation.address.find((item) =>
    item.types.includes('locality')
  );
  const country = props.currentLocation.address.find((item) => {
    return item.types.includes('country');
  });

  selectedLocation.value = city.long_name + ', ' + country.long_name;
}

const emit = defineEmits(['placeChanged']);

const loadGoogleMapsApi = () => {
  return new Promise((resolve, reject) => {
    if (typeof google !== 'undefined') {
      resolve(google);
      return;
    }

    const checkGoogleMapsApi = () => {
      if (typeof google !== 'undefined') {
        resolve(google);
      } else {
        setTimeout(checkGoogleMapsApi, 100);
      }
    };
    checkGoogleMapsApi();
  });
};

const emitPlaceChanged = (place) => {
  emit('placeChanged', place);
};

onMounted(async () => {
  try {
    await loadGoogleMapsApi();
    autocomplete = new google.maps.places.Autocomplete(streeRef.value, {
      types: ['(cities)'],
      componentRestrictions: { country: 'pl' },
      fields: ['address_components', 'geometry'],
    });

    google.maps.event.addListener(autocomplete, 'place_changed', () => {
      emitPlaceChanged(autocomplete.getPlace());
    });
  } catch (error) {
    console.error(error);
  }
});

onUnmounted(() => {
  if (!google) return;
  google && google.maps.event.clearInstanceListeners(autocomplete);
});
</script>

<style lang="scss" scoped>
.pac-container {
}
.pac-icon {
}
.pac-item {
}
.pac-item:hover {
}
.pac-item-selected {
}
.pac-item-query {
}
.pac-matched {
}
</style>

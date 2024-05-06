<template>
  <input
    type="text"
    id="autocomplete"
    placeholder="Wprowadź miejscowość..."
    ref="streeRef"
    @input="logLoc"
    required
    @blur="emit('placeChanged', null)"
  />
</template>

<script setup lang="ts">
const streeRef = ref();
let autocomplete;

const emit = defineEmits(['placeChanged']);

onMounted(() => {
  setTimeout(() => {
    if (!google) return;
    autocomplete =
      google &&
      new google.maps.places.Autocomplete(streeRef.value, {
        types: ['(cities)'],
        componentRestrictions: { country: 'pl' },
        fields: ['address_components', 'geometry'],
      });

    google &&
      google.maps.event.addListener(autocomplete, 'place_changed', () => {
        emit('placeChanged', autocomplete.getPlace());
      });
  }, 1000);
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

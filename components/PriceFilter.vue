<template>
  <div class="price-filter">
    <label for="min-price">{{ $t('from') }} </label>
    <input
      type="number"
      class="price-input"
      id="min-price"
      v-model.number="minPrice"
      @input="updateFilter"
    />

    <label for="max-price"> {{ $t('to') }} </label>
    <input
      type="number"
      class="price-input"
      id="max-price"
      v-model.number="maxPrice"
      @input="updateFilter"
      max="100000"
    />
    <p class="price-error">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n();

const minPrice = ref(0);
const maxPrice = ref(100000);
const priceFilter = useState('priceFilter');
const error = ref('');

const updateFilter = debounceFunction(() => {
  if (minPrice.value == null) {
    minPrice.value = 0;
  }
  if (maxPrice.value == null) {
    maxPrice.value = 100000;
  }

  if (minPrice.value > maxPrice.value) {
    error.value = t('priceError');
    return;
  }

  error.value = '';

  priceFilter.value = {
    minPrice: minPrice.value,
    maxPrice: maxPrice.value,
  };
});
</script>

<style lang="scss" scoped>
.price-filter {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 50px;
  margin: 10px 10px 10px 10px;
  padding: 0 10px;
  border: 1px solid var(--light-dark-color);
  border-radius: 10px;
  justify-content: center;
  flex-wrap: wrap;
}

input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type='number'] {
  -moz-appearance: textfield;
}

.price-input {
  margin: 0 8px;
  width: 80px;
  border: 1px solid var(--light-color);
  border-radius: 10px;
  text-align: center;
  color: var(--text-color);
  background: var(--background-color);
}

.price-error {
  position: absolute;
  bottom: 0;
  margin: 0;
  font-size: 12px;
  font-style: italic;
  color: var(--warning-color);
}
</style>

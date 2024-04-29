<template>
  <div class="product-details-card">
    <ProductImages :product="product" />
    <div class="product-description">
      <div class="product-title">
        {{ product.name.slice(0, 150) }}
      </div>
      <div class="product-price">
        {{ product.price.amount + getCurrency(product.price.currency) }}
      </div>
      <div class="product-specs">
        <p class="product-specs-description">
          {{ product.description }}
        </p>
        <ul class="product-filters">
          <li class="product-filters-items" v-for="filter in product.filters">
            {{ getFilterName(filter) }}
          </li>
        </ul>
      </div>
      <div class="additional-data">
        <div class="product-owner">
          <p class="icon icon-owner"></p>
          Użytkownik: {{ product.owner?.name ?? 'Anonim' }}
        </div>
        <div class="product-city">
          <p class="icon icon-city"></p>
          Lokalizacja: {{ getCity(product) }}
        </div>
        <div class="product-creation-date">
          <p class="icon icon-date"></p>
          Data dodania: {{ getCreatedDate(product) }}
        </div>
      </div>
      <div
        v-if="user && user.uid != product.userId"
        class="contact-button-wrapper"
      >
        <button @click="showNumber = true" class="contact-button">
          <span v-if="!showNumber">Zadzwoń / SMS</span
          ><span v-else
            ><a
              v-if="product.owner?.number"
              :href="`tel:${product.owner?.number}`"
              >{{ product.owner?.number }}</a
            >
            <span v-else>...</span></span
          >
        </button>
        <button
          @click="initializeNewChat(product)"
          class="chat-button"
        ></button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { user } = useUser();
const route = useRoute();
const filters = useState('filters');
const currentProduct = await useSingleProduct(route.params.id);

const product = ref(currentProduct.product);
const showNumber = ref(false);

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

const initializeNewChat = (product) => {
  const clickedFromPlp = useState('clickedFromPlp');
  clickedFromPlp.value = true;
  const currentUserChatProduct = useState('currentUserChatProduct');
  currentUserChatProduct.value = product;

  const isChatboxOpen = useState('isChatboxOpen');
  isChatboxOpen.value = true;
};
</script>

<style lang="scss" scoped>
.product-details-card {
  color: var(--dark-color);
  padding: 10px;
  margin-bottom: 20px;
  width: 90%;
  max-width: 1000px;
  border-radius: 25px;
  -webkit-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  -moz-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);

  :deep(.product-image) {
    height: auto;
    max-height: 800px;
  }
}

.product-price {
  display: inline-block;
  flex-shrink: 100%;
  border: 2px solid var(--dark-color);
  border-radius: 10px;
  padding: 5px 10px;
  font-weight: 700;
  font-size: 20px;
  color: var(--dark-blue);
}

.product-title {
  margin-bottom: 10px;
  font-size: 20px;
  font-weight: 600;
  word-wrap: break-word;

  a {
    text-decoration: none;
    color: var(--dark-blue);
  }
}

.product-specs {
  &-description {
    margin: 10px 0 10px 0;
    font-size: 18px;
  }

  &-more {
    font-style: italic;
    color: var(--medium-grey);
    text-decoration: underline;
  }
}

.product-description {
  padding: 5px;
}

.product-filters-accordion {
  margin-bottom: 15px;
}

.product-filters {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.product-filters-items {
  border: 1px solid var(--medium-grey);
  border-radius: 10px;
  padding: 5px;
  font-size: 12px;
}

.additional-data {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 15px;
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

.product-distance-text {
  color: var(--medium-grey);
  font-style: italic;
  margin-left: -5px;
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

.contact-button {
  &-wrapper {
    display: flex;
    text-align: center;
    margin: auto 0 0 0;
    gap: 10px;
  }

  @include button-primary;
  padding: 15px;
  width: 100%;

  a {
    text-decoration: none;
    color: var(--dark-blue);
  }
}

.chat-button {
  @include button-primary;
  width: 100px;
  height: 50px;
  padding: 15px;
  background-repeat: no-repeat;
  background-size: 40%;
  background-position: center;
  background-image: url('@/assets/icons/speech-bubble-icon.svg');
}
</style>

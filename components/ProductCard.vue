<template>
  <div class="product-card">
    <ProductImages :product="product" :disable-click="true" />
    <div class="product-description">
      <div class="product-title">
        <NuxtLink :to="localePath(`/details/${product.id}`)">{{
          product.name.slice(0, 150)
        }}</NuxtLink>
        <AddToFav :product="product" />
        <!-- <div class="product-go-details">
          <NuxtLink :to="localePath(`/details/${product.id}`)">Otwórz</NuxtLink>
        </div> -->
      </div>
      <div class="product-price">
        {{ product.price.amount + getCurrency(product.price.currency) }}
      </div>
      <div class="product-specs">
        <p class="product-specs-description" v-if="!descriptionExpanded">
          {{ shortDescription
          }}<span
            class="product-specs-more"
            @click="descriptionExpanded = true"
          >
            {{ $t('more') }}
          </span>
        </p>
        <p class="product-specs-description" v-else="descriptionExpanded">
          {{ product.description }}
        </p>
        <Accordion
          class="product-filters-accordion"
          :label="$t('filtersParams')"
          :isTextCenter="true"
        >
          <ul class="product-filters">
            <li class="product-filters-items" v-for="filter in nonOtherFilters">
              {{ getFilterName(filter) }}
            </li>
          </ul>
        </Accordion>
      </div>
      <ProductInfo :product="product" />
      <div
        v-if="user && user.uid != product.userId"
        class="contact-button-wrapper"
      >
        <button
          v-if="product.owner?.number"
          @click="showNumber = true"
          class="contact-button"
        >
          <span v-if="!showNumber">{{ $t('callOrSms') }}</span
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
      <div v-else-if="user && user.uid == product.userId" class="login-to-see">
        {{ $t('yourOffer') }}
      </div>
      <div v-else-if="!user" class="login-to-see">
        {{ $t('logToSeeContactInfo') }}
      </div>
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

const { user } = useUser();
const { locale } = useI18n();

const showNumber = ref(false);
const shortDescription = ref(props.product.description.slice(0, 100) + '...');
const descriptionExpanded = ref(false);

if (props.product.description.length < 100) {
  descriptionExpanded.value = true;
}

const filters = useState('filters');

const nonOtherFilters = computed(() =>
  props.product.filters.filter((filter) => filter.selected !== 'other')
);

const getFilterName = (selectedFilter: SelectedFilter) => {
  if (!filters.value) return;

  const selectedFilterData = filters.value.find(
    (item) => item.name == selectedFilter.name
  );
  const selectedFilterValue = selectedFilterData?.options.find(
    (option) => option.name == selectedFilter.selected
  );

  return (
    selectedFilterData?.label[locale.value] +
    ': ' +
    selectedFilterValue?.label[locale.value]
  );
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
.product-card {
  color: var(--dark-color);
  flex-grow: 1;
  padding: 10px;
  margin: 10px;
  max-width: 400px;
  border-radius: 10px;
  -webkit-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  -moz-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
}

.product-price {
  display: inline-block;
  flex-shrink: 100%;
  // border: 2px solid var(--dark-color);
  border-radius: 10px;
  // padding: 5px 10px;
  font-weight: 800;
  font-size: 20px;
  color: var(--dark-blue);
}

.product-title {
  margin: 0 0 5px 0;
  font-size: 20px;
  font-weight: 600;
  word-wrap: break-word;
  position: relative;
  display: flex;
  align-items: center;

  a {
    text-decoration: none;
    color: var(--dark-blue);
  }
}

.product-go-details {
  margin: 0 0 0 0;

  a {
    font-size: 16px;
    color: var(--dark-color);
    border-radius: 10px;
    border: 1px solid var(--light-color);
    padding: 5px;
  }
}

.product-specs {
  &-description {
    margin: 15px 0 20px 0;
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

.contact-button {
  &-wrapper {
    display: flex;
    text-align: center;
    margin: auto 0 0 0;
    gap: 10px;
    justify-content: center;
  }

  @include button-primary;
  padding: 15px;
  width: 100%;

  a {
    color: var(--dark-blue);
  }
}

.chat-button {
  @include button-primary;
  width: 100%;
  height: 50px;
  padding: 15px;
  background-repeat: no-repeat;
  background-size: 40px;
  background-position: center;
  background-image: url('@/assets/icons/speech-bubble-icon.svg');
}

.login-to-see {
  border: 1px solid var(--light-color);
  color: var(--medium-grey);
  font-style: italic;
  text-align: center;
  padding: 13px;
  border-radius: 10px;
}
</style>

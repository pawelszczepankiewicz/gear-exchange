<template>
  <div class="product-details-card" :id="$route.params.id">
    <Breadcrumbs />
    <h1 class="product-title">
      {{ product.name.slice(0, 150) }}
    </h1>
    <p v-if="product.archived" class="archived-pdp">
      {{ $t('offerArchived') }}
    </p>
    <ProductImages :product="product" />
    <div class="product-description">
      <div class="price-fav">
        <div class="product-price">
          {{ product.price.amount + getCurrency(product.price.currency) }}
        </div>
        <AddToFav
          v-if="user && user.uid != product.userId"
          :product="product"
        />
      </div>
      <div class="product-specs">
        <p class="product-specs-description">
          {{ product.description }}
        </p>
        <ul class="product-filters">
          <li class="product-filters-items" v-for="filter in nonOtherFilters">
            {{ getFilterName(filter) }}
          </li>
        </ul>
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
      <div v-else-if="!user" class="login-to-see">
        {{ $t('logToSeeContactInfo') }}
      </div>
    </div>
    <OffersFromSeller :user-id="product.userId" />
  </div>
</template>

<script setup lang="ts">
const { user } = useUser();
const filters = useState('filters');

const props = defineProps({
  product: {
    type: Object,
  },
});

const { locale } = useI18n();

const product = ref(props.product);
const showNumber = ref(false);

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

const nonOtherFilters = computed(() =>
  product.value.filters.filter((filter) => filter.selected !== 'other')
);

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
  color: var(--text-color);
  padding: 10px;
  margin: 10px;
  margin-bottom: 20px;
  width: 100%;
  max-width: 1000px;
  border-radius: 25px;
  box-sizing: border-box;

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
  margin-top: 5px;
  filter: invert(var(--invert-value));
}

.product-title {
  word-wrap: break-word;
  margin: 10px 0 10px 5px;
}

.price-fav {
  display: flex;
  align-items: center;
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
  flex: 1 1 0px;

  a {
    text-decoration: none;
    color: var(--dark-blue);
  }
}

.archived-pdp {
  margin: 10px 0;
  padding: 10px;
  font-size: 18px;
  font-weight: 800;
  text-align: center;
  border: 1px solid var(--dark-color);
  border-radius: 5px;
  color: var(--text-color);
}

.chat-button {
  @include button-primary;
  flex: 1 1 0px;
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

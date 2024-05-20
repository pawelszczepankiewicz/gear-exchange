<template>
  <div class="menu-buttons-section">
    <button
      v-if="!$route.params.id"
      class="menu-button-filters"
      @click="toggleFilersSidebar"
    >
      <p class="menu-button-filters-icon"></p>
      <p class="menu-button-text">{{ $t('filterOffers') }}</p>
    </button>
    <button
      v-if="user && user.emailVerified"
      class="menu-button-add"
      @click="toggleAddItemModal"
    >
      <p class="menu-button-add-icon"></p>
      <p class="menu-button-text">{{ $t('add') }}</p>
    </button>
    <button class="menu-button-account" @click="toggleAccountSidebar">
      <p class="menu-button-account-icon"></p>
      <p class="menu-button-text">{{ $t('account') }}</p>
    </button>
  </div>
</template>

<script setup lang="ts">
const { user } = useUser();

const filtersSidebarHidden = useState('filtersSidebarHidden');
const toggleFilersSidebar = () => {
  filtersSidebarHidden.value = !filtersSidebarHidden.value;
  if (!accoutSidebarHidden.value && window.innerWidth < 700) {
    accoutSidebarHidden.value = true;
  }
};

const addItemModalVisible = useState('addItemModalVisible');
const toggleAddItemModal = () => {
  if (!user.value) {
    toggleAccountSidebar();
  } else {
    addItemModalVisible.value = !addItemModalVisible.value;
    if (window.innerWidth < 700) {
      accoutSidebarHidden.value = true;
      filtersSidebarHidden.value = true;
    }
  }
};

const accoutSidebarHidden = useState('accoutSidebarHidden');
const toggleAccountSidebar = () => {
  accoutSidebarHidden.value = !accoutSidebarHidden.value;
  if (!filtersSidebarHidden.value && window.innerWidth < 700) {
    filtersSidebarHidden.value = true;
  }
};
</script>

<style lang="scss" scoped>
.menu-buttons-section {
  display: flex;
  gap: 5px;
  justify-content: space-around;
  background-color: white;
  padding: 5px;
  -webkit-box-shadow: 3px 6px 19px -5px rgba(66, 68, 90, 1);
  -moz-box-shadow: 3px 6px 19px -5px rgba(66, 68, 90, 1);
  box-shadow: 3px 6px 19px -5px rgba(66, 68, 90, 1);
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  position: fixed;
  inset: auto 0 0 0;
  z-index: 5;
}

.menu-button {
  &-filters {
    @include button-primary;
    display: flex;
    flex-grow: 1;
    align-items: center;
    padding: 10px 15px;

    &-icon {
      background-image: url('@/assets/icons/control-panel-icon.svg');
      width: 25px;
      height: 25px;
      cursor: pointer;
      margin: 0 10px 0 auto;

      @include for-ultra-small() {
        display: none;
      }
    }
  }

  &-add {
    @include button-primary;
    display: flex;

    flex-grow: 1;
    align-items: center;
    padding: 10px 15px;

    &-icon {
      background-image: url('@/assets/icons/plus-round-line-icon.svg');
      width: 25px;
      height: 25px;
      cursor: pointer;
      margin: 0 10px 0 auto;

      @include for-ultra-small() {
        display: none;
      }
    }
  }

  &-account {
    @include button-primary;
    display: flex;
    flex-grow: 1;
    align-items: center;
    padding: 10px 15px;

    &-icon {
      background-image: url('@/assets/icons/enrollment-icon.svg');
      background-repeat: no-repeat;
      width: 25px;
      height: 25px;
      cursor: pointer;
      margin: 0 10px 0 auto;

      @include for-ultra-small() {
        display: none;
      }
    }
  }
}

.menu-button-text {
  margin: 0 auto 0 0;

  @include for-ultra-small() {
    margin: 0 auto;
  }
}
</style>

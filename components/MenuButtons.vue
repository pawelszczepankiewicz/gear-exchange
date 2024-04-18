<template>
  <div class="filters-button-section">
    <button class="menu-button-filters" @click="toggleFilersSidebar">
      <p class="menu-button-filters-icon"></p>
      Filters
    </button>
    <button class="menu-button-add" @click="openAddItemModal">
      <p class="menu-button-add-icon"></p>
      Dodaj
    </button>
    <button class="menu-button-account" @click="toggleAccountSidebar">
      <p class="menu-button-account-icon"></p>
      Konto
    </button>
  </div>
</template>

<script setup lang="ts">
const { addItemModalState, openAddItemModal, closeAddItemModal } = useUiState();

const sidebarHidden = useState('filtersSidebarHidden');
const toggleFilersSidebar = () => {
  sidebarHidden.value = !sidebarHidden.value;
};

const accoutSidebarHidden = useState('accoutSidebarHidden', () => false);
const toggleAccountSidebar = () => {
  accoutSidebarHidden.value = !accoutSidebarHidden.value;
};
</script>

<style lang="scss" scoped>
.filters-button-section {
  display: flex;
  gap: 5px;
  justify-content: space-around;
  background-color: white;
  padding: 5px;
  -webkit-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  -moz-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  border-top-left-radius: 5px;
  border-top-right-radius: 5px;
}

.menu-button {
  &-filters {
    @include button-primary;
    display: flex;
    align-items: center;
    padding: 10px 15px;

    &-icon {
      background-image: url('@/assets/icons/control-panel-icon.svg');
      width: 25px;
      height: 25px;
      cursor: pointer;
      margin: 0 10px 0 0;
    }
  }

  &-add {
    @include button-primary;
    display: flex;
    align-items: center;
    padding: 10px 15px;

    &-icon {
      background-image: url('@/assets/icons/plus-round-line-icon.svg');
      width: 25px;
      height: 25px;
      cursor: pointer;
      margin: 0 10px 0 0;
    }
  }

  &-account {
    @include button-primary;
    display: flex;
    align-items: center;
    padding: 10px 15px;

    &-icon {
      background-image: url('@/assets/icons/enrollment-icon.svg');
      background-repeat: no-repeat;
      width: 25px;
      height: 25px;
      cursor: pointer;
      margin: 0 10px 0 0;
    }
  }
}
</style>

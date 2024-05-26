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
    <button class="menu-button-add" @click="toggleAddItemModal">
      <p class="menu-button-add-icon"></p>
      <p class="menu-button-text">{{ $t('add') }}</p>
    </button>
    <button class="menu-button-account" @click="toggleAccountSidebar">
      <p class="menu-button-account-icon"></p>
      <p class="menu-button-text">{{ $t('account') }}</p>
    </button>
    <Transition name="popup">
      <p class="login-message" v-if="isLoginMessageVisible">
        {{ $t('loginToAdd') }}
      </p>
    </Transition>
  </div>
</template>

<script setup lang="ts">
const { user } = useUser();

const isLoginMessageVisible = ref(false);

const showLoginMessage = () => {
  isLoginMessageVisible.value = true;

  setTimeout(() => (isLoginMessageVisible.value = false), 3000);
};

const filtersSidebarHidden = useState('filtersSidebarHidden');
const toggleFilersSidebar = () => {
  filtersSidebarHidden.value = !filtersSidebarHidden.value;
  if (!accoutSidebarHidden.value && window.innerWidth < 700) {
    accoutSidebarHidden.value = true;
  }
};

const addItemModalVisible = useState('addItemModalVisible');
const toggleAddItemModal = () => {
  if (user.value && user.value.emailVerified) {
    addItemModalVisible.value = !addItemModalVisible.value;
    if (window.innerWidth < 700) {
      accoutSidebarHidden.value = true;
      filtersSidebarHidden.value = true;
    }
  } else {
    accoutSidebarHidden.value = false;
    showLoginMessage();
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
  background-color: var(--background-color);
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

.login-message {
  position: absolute;
  text-align: center;
  left: 50%;
  transform: translateX(-50%);
  top: -70px;
  background-color: var(--background-color);
  border: 1px solid var(--light-grey-color);
  z-index: 8;
  box-shadow: 0 1px 14px rgba(0, 0, 0, 0.2);
  padding: 10px;
  border-radius: 10px;
  font-size: 12px;
}

.popup-enter-active,
.popup-leave-active {
  transition: all 0.2s ease;
}

.popup-enter-from,
.popup-leave-to {
  opacity: 0;
  transform: scale(0.1);
  transform-origin: center;
}
</style>

<template>
  <header class="site-header">
    <button
      v-if="$route.fullPath == '/' || $route.fullPath == '/en'"
      class="header-filters-button"
      @click="toggleFiltersSidebar"
    ></button>
    <p class="go-back-button" @click="goHome" v-else></p>
    <div class="header-brand" @click="goHome">
      <img src="/muzovo-long-black-small.png" alt="My Logo" class="logo" />
      <!-- <p class="header-subtitle" @click="goHome">{{ $t('headerSubttitle') }}</p> -->
    </div>
    <LoadSpinner v-if="loading" class="loader-spinner-head" />
    <button
      v-else-if="!user"
      class="header-account-button-not"
      @click="toggleAccountSidebar"
    ></button>
    <button
      v-else
      class="header-account-button-log"
      @click="toggleAccountSidebar"
    ></button>
  </header>
</template>

<script setup lang="ts">
const { user, loading } = useUser();
const localePath = useLocalePath();

const goHome = () => {
  navigateTo({
    path: localePath('/'),
  });
};

const filtersSidebarHidden = useState('filtersSidebarHidden');
const toggleFiltersSidebar = () => {
  filtersSidebarHidden.value = !filtersSidebarHidden.value;
};

const accoutSidebarHidden = useState('accoutSidebarHidden');
const toggleAccountSidebar = () => {
  accoutSidebarHidden.value = !accoutSidebarHidden.value;
};
</script>

<style lang="scss" scoped>
.site-header {
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 10px 0;
}

.header-brand {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  cursor: pointer;
  flex-basis: 100%;
  filter: invert(var(--invert-value));
}

.header-subtitle {
  margin: 0;
  color: var(--medium-grey);
  font-style: italic;
  font-weight: 600;
  letter-spacing: 2px;
  cursor: pointer;
  flex-basis: 100%;
}

.go-back-button {
  border: none;
  background-color: transparent;
  background-repeat: no-repeat;
  background-position: center;
  background-image: url('@/assets/icons/angle-circle-left-icon.svg');
  filter: invert(var(--invert-value));
  width: 25px;
  height: 25px;
  cursor: pointer;
  margin: 0 auto 0 10px;
}

.header-filters-button {
  border: none;
  background-color: transparent;
  background-repeat: no-repeat;
  background-position: center;
  background-image: url('@/assets/icons/control-panel-icon.svg');
  filter: invert(var(--invert-value));
  width: 25px;
  height: 25px;
  cursor: pointer;
  margin: 0 auto 0 10px;
}
.header-account-button-log {
  border: none;
  background-color: transparent;
  background-repeat: no-repeat;
  background-position: center;
  background-image: url('@/assets/icons/approved-profile-icon.svg');
  filter: invert(var(--invert-value));
  width: 25px;
  height: 25px;
  cursor: pointer;
  margin: 0 10px 0 auto;
  position: relative;
}
.header-account-button-not {
  border: none;
  background-color: var(--background-color);
  background-repeat: no-repeat;
  background-position: center;
  background-image: url('@/assets/icons/login-icon.svg');
  filter: invert(var(--invert-value));
  width: 25px;
  height: 25px;
  cursor: pointer;
  margin: 0 10px 0 auto;
}

.loader-spinner-head {
  width: 25px;
  height: 25px;
  margin: 0;
  padding: 0;
  margin: 0 10px 0 auto;

  :deep(.spinner-icon) {
    width: 15px;
    height: 15px;
  }
}

.logo {
  width: 150px;

  @include for-desktop() {
    width: 100%;
    min-width: 50px;
    max-width: 200px;
    height: auto;
  }
}
</style>

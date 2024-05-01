<template>
  <header class="site-header">
    <button
      v-if="!$route.params.id"
      class="header-filters-button"
      @click="toggleFiltersSidebar"
    ></button>
    <p class="go-back-button" @click="goHome" v-else></p>
    <div class="header-brand" @click="goHome">
      <img src="/assets/new-logo.png" alt="My Logo" class="logo" />
    </div>
    <button
      v-if="!user"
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
const { user } = useUser();

const goHome = () => {
  navigateTo({
    path: '/',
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
}

.go-back-button {
  border: none;
  background-color: white;
  background-repeat: no-repeat;
  background-position: center;
  background-image: url('@/assets/icons/angle-circle-left-icon.svg');
  width: 25px;
  height: 25px;
  cursor: pointer;
  margin: 0 auto 0 10px;
}

.header-filters-button {
  border: none;
  background-color: white;
  background-repeat: no-repeat;
  background-position: center;
  background-image: url('@/assets/icons/control-panel-icon.svg');
  width: 25px;
  height: 25px;
  cursor: pointer;
  margin: 0 auto 0 10px;
}
.header-account-button-log {
  border: none;
  background-color: white;
  background-repeat: no-repeat;
  background-position: center;
  background-image: url('@/assets/icons/approved-profile-icon.svg');
  width: 25px;
  height: 25px;
  cursor: pointer;
  margin: 0 10px 0 auto;
  position: relative;
}
.header-account-button-not {
  border: none;
  background-color: white;
  background-repeat: no-repeat;
  background-position: center;
  background-image: url('@/assets/icons/login-icon.svg');
  width: 25px;
  height: 25px;
  cursor: pointer;
  margin: 0 10px 0 auto;
}

.header-subtitle {
  flex-basis: 100%;
  margin: 0;
  font-style: italic;
  letter-spacing: 2px;
  font-weight: 400;
  color: var(--light-dark-color);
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

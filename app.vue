<template>
  <div>
    <header class="site-header">
      <button
        class="header-filters-button"
        @click="toggleFiltersSidebar"
      ></button>
      <div class="header-brand">
        <img src="~/assets/logo_200x200.png" alt="My Logo" class="logo" />
        <h1 class="header-title">Gitarovo</h1>
        <h2 class="header-subtitle">Gitary używane</h2>
      </div>
      <button
        class="header-account-button"
        @click="toggleAccountSidebar"
      ></button>
    </header>

    <main class="main-content">
      <FiltersSidebar />
      <ProductsListing />
      <AccountSidebar />
      <MenuButtons />
      <ChatBox v-if="user && currentUserChatProduct?.userId && isChatboxOpen" />
      <ChatUnreadIcon />
    </main>
  </div>
</template>

<script setup lang="ts">
const currentUserChatProduct = useState('currentUserChatProduct');
const isChatboxOpen = useState('isChatboxOpen');
const { user } = useUser();

useChatListner();

const filtersSidebarHidden = useState('filtersSidebarHidden');
const toggleFiltersSidebar = () => {
  filtersSidebarHidden.value = !filtersSidebarHidden.value;
};

const accoutSidebarHidden = useState('accoutSidebarHidden');
const toggleAccountSidebar = () => {
  accoutSidebarHidden.value = !accoutSidebarHidden.value;
};

onBeforeMount(async () => {
  const { documents } = await useFiltersCollection('filters');
  const sortedDocs = documents.value.sort((a, b) => {
    return a.sortOrder - b.sortOrder;
  });

  useState('filters', () => sortedDocs);
});
</script>

<style lang="scss" scoped>
.site-header {
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  margin: 20px 0;
}

.header-brand {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}

.header-filters-button {
  border: none;
  background-color: white;
  background-repeat: no-repeat;
  background-position: center;
  background-image: url('@/assets/icons/control-panel-icon.svg');
  width: 35px;
  height: 35px;
  cursor: pointer;
  margin: 0 auto 0 10px;
}
.header-account-button {
  border: none;
  background-color: white;
  background-repeat: no-repeat;
  background-position: center;
  background-image: url('@/assets/icons/enrollment-icon.svg');
  width: 35px;
  height: 35px;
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

.header-title {
  margin: 0;
}

.logo {
  width: 50px; /* Adjust the width as needed */
  height: auto; /* Maintain aspect ratio */
}
</style>

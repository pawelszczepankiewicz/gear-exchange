<template>
  <div class="all-content">
    <MainHeader />
    <hr class="divider" />
    <main class="main-content">
      <ClientOnly>
        <CookieBanner />
      </ClientOnly>
      <FiltersSidebar />
      <NuxtPage />
      <AccountSidebar />
      <MenuButtons />
      <ChatBox v-if="user && currentUserChatProduct?.userId && isChatboxOpen" />
      <ChatUnreadIcon v-if="user" />
      <ToastMessage />
    </main>
    <footer class="footer-main-wrapper">
      <Footer />
    </footer>
  </div>
</template>

<script setup lang="ts">
const currentUserChatProduct = useState('currentUserChatProduct');
const isChatboxOpen = useState('isChatboxOpen');
const filtersCalculated = useState('filtersCalculated', () => false); // Initialize filtersCalculated to false
const { user } = useUser();
const { setTheme } = useTheme();

useChatListner();

onBeforeMount(async () => {
  const { documents } = await useFiltersCollection('filtersNew');
  const sortedDocs = documents.value.sort((a, b) => {
    return a.sortOrder - b.sortOrder;
  });
  useState('filters', () => sortedDocs);

  const { loadFavorites } = await useFavouritesCollection();
  loadFavorites();
});

onMounted(() => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  setTheme(savedTheme);
});
</script>

<style lang="scss" scoped>
.divider {
  width: 100%;
  text-align: left;
  margin-left: 0;
  border: 0;
  border-top: 1px solid var(--light-grey-color);
  margin: 10px 0 0 0;
}

.all-content {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.footer-main-wrapper {
  flex-shrink: 0;
}
</style>

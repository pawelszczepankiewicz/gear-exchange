<template>
  <div class="filters-button-section">
    <button class="filters-button" @click="toggleSidebar">Filters</button>
  </div>
</template>

<script setup lang="ts">
const filtersSidebarHidden = useState('filtersSidebarHidden', () => false);

const toggleSidebar = () => {
  filtersSidebarHidden.value = !filtersSidebarHidden.value;
};
</script>

<style lang="scss">
.filters-button {
  @include button-primary;
  width: 95%;
  margin: 10px;
  height: 50px;
}
</style>

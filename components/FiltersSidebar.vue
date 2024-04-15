<template>
  <div :class="['sidebar', { hidden: sidebarHidden }]">
    <div class="filters-sidebar-title">
      <h2>Filters</h2>
    </div>
    <div class="sidebar-filters" v-for="filter in filters">
      <Accordion :label="filter.label">
        <p v-for="option in filter.options">
          <input type="checkbox" value="option.name" />
          {{ option.label }}
        </p>
      </Accordion>
    </div>
  </div>
</template>

<script setup lang="ts">
const sidebarHidden = useState('filtersSidebarHidden');
const filters = useState<Filter[]>('filters')
</script>

<style lang="scss">
.sidebar {
  position: fixed;
  border-top-right-radius: 25px;
  border-bottom-right-radius: 25px;
  inset: 0 auto 0 0;
  background-color: var(--light-color);
  width: 350px;
  -webkit-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  -moz-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
}

.sidebar-filters {
  text-align: center;
}

.filters-sidebar-title {
  text-align: center;
}

.filters-button-section {
  position: fixed;
  inset: auto 0 0 0;
  text-align: center;
}
</style>

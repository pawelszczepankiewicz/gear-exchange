<template>
  <div :class="['account-sidebar', { hidden: accoutSidebarHidden }]">
    <div class="account-sidebar-title">
      <h2>Account</h2>
      <Modal button-text="Add item" title="Add item">
        <AddItemForm />
      </Modal>
      <div class="sidebar-filters" v-for="item in accountMenu">
        <Accordion :label="item.label"> Menu </Accordion>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const accoutSidebarHidden = useState('accoutSidebarHidden');

const accountMenu = [
  {
    name: 'myItems',
    label: 'My items',
    options: ['electric', 'classic', 'acustic', 'bass', 'other'],
  },
  { name: 'likedItems', label: 'Liked Items', options: ['4', '5', '6'] },
];
</script>

<style>
.account-sidebar {
  position: fixed;
  border-top-left-radius: 25px;
  border-bottom-left-radius: 25px;
  inset: 0 0 0 auto;
  background-color: var(--light-color);
  width: 350px;
  overflow: auto;
  -webkit-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  -moz-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
}

.account-sidebar-title {
  text-align: center;
}
</style>

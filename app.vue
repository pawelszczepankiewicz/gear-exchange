<template>
  <header>
    <h1>Gear Exchange</h1>
  </header>

  <main class="main-content">
    <FiltersSidebar />
    <ProductsListing />
    <AccountSidebar />
    <AccountButton />
    <FiltersButton />
  </main>
</template>

<script setup lang="ts">
useState('filters', () => [
  {
    name: 'guitarType',
    label: 'Guitar type',
    options: [{ name: 'electric', label: 'Electric' }, { name: 'acustic', label: 'Acustic' }, { name: 'classic', label: 'Classic' }],
  },
  { name: 'stringsCount', label: 'Strigns count', options: [{ name: '4', label: 'Four' }, { name: '5', label: 'Five' }, { name: '6', label: 'Six' }] },
]);

useState('products', () => [
  {
    id: '1',
    name: 'Fender Stratocaster',
    price: {
      amount: 2500,
      currency: 'zł'
    },
    description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita, corporis.',
    filters: [{ name: 'guitarType', selected: 'electric' }, { name: 'stringsCount', selected: '6' }],
  },
  {
    id: '2',
    name: 'Gibson',
    price: {
      amount: 2500,
      currency: 'zł'
    },
    description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita, corporis.',
    filters: [{ name: 'guitarType', selected: 'electric' }, { name: 'stringsCount', selected: '6' }],
  },
  {
    id: '3',
    name: 'Yamaha',
    price: {
      amount: 2500,
      currency: 'zł'
    },
    description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita, corporis.',
    filters: [{ name: 'guitarType', selected: 'electric' }, { name: 'stringsCount', selected: '6' }],
  },
  {
    id: '4',
    name: 'LTD',
    price: {
      amount: 2500,
      currency: 'zł'
    },
    description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita, corporis.',
    filters: [{ name: 'guitarType', selected: 'electric' }, { name: 'stringsCount', selected: '6' }],
  },
  {
    id: '5',
    name: 'Music Man',
    price: {
      amount: 2500,
      currency: 'zł'
    },
    description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita, corporis.',
    filters: [{ name: 'guitarType', selected: 'electric' }, { name: 'stringsCount', selected: '6' }],
  },
  {
    id: '6',
    name: 'Mayones',
    price: {
      amount: 2500,
      currency: 'zł'
    },
    description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita, corporis.',
    filters: [{ name: 'guitarType', selected: 'electric' }, { name: 'stringsCount', selected: '6' }],
  },
  {
    id: '7',
    price: {
      amount: 2500,
      currency: 'zł'
    },
    name: 'Fender Stratocaster',
    description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita, corporis.',
    filters: [{ name: 'guitarType', selected: 'electric' }, { name: 'stringsCount', selected: '6' }],
  },
  {
    id: '7',
    price: {
      amount: 2500,
      currency: 'zł'
    },
    name: 'Fender Stratocaster',
    description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita, corporis.',
    filters: [{ name: 'guitarType', selected: 'electric' }, { name: 'stringsCount', selected: '6' }],
  },
]);
</script>

<style>
header {
  text-align: center;
}
</style>

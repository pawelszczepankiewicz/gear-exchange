<template>
  <div>
    <div>
      <button @click="setLocale('pl')">pl</button>
      <button @click="setLocale('en')">en</button>
      <p>{{ $t('welcome') }}</p>
    </div>
  </div>
</template>

<script setup>
const { locale, setLocale } = useI18n();
</script>

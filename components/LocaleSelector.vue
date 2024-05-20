<template>
  <div>
    <div>
      <button
        v-if="locale == 'pl'"
        class="locale-button locale-button-pl"
        @click="setLocale('en')"
      ></button>
      <button
        v-if="locale == 'en'"
        class="locale-button locale-button-en"
        @click="setLocale('pl')"
      ></button>
    </div>
  </div>
</template>

<script setup>
const { locale, setLocale } = useI18n();
</script>

<style scoped lang="scss">
.locale-button {
  border: none;
  background-color: white;
  background-repeat: no-repeat;
  background-position: center;

  width: 25px;
  height: 25px;
  cursor: pointer;

  &-pl {
    background-image: url('@/assets/icons/pl-language-icon.svg');
  }

  &-en {
    background-image: url('@/assets/icons/en-language-icon.svg');
  }
}
</style>

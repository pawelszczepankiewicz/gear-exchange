<template>
  <div class="logout-button-wrapper">
    <button class="logout-button" @click="signoutUser">
      {{ $t('logout') }}
    </button>
  </div>
</template>

<script setup>
import { signOut } from 'firebase/auth';

const { $auth } = useNuxtApp();
const { user } = useUser();

const signoutUser = () => {
  signOut($auth);
};
</script>

<style lang="scss">
.logout-button {
  @include button-primary;
  padding: 10px 15px;
  margin: 10px 0 100px 0;
}
</style>

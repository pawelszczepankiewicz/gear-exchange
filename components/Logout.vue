<template>
  <div class="logout-button-wrapper">
    <button class="logout-button" @click="signoutUser">Wyloguj</button>
  </div>
</template>

<script setup>
import { signOut } from 'firebase/auth';

const { $auth } = useNuxtApp();
const { user } = useUser();

const signoutUser = () => {
  signOut($auth);
};

const deleteUser = async () => {
  try {
    await user.value.delete();
    console.log('User deleted successfully');
  } catch (error) {
    console.error('Error deleting user:', error.message);
  }
};
</script>

<style lang="scss">
.logout-button {
  @include button-primary;
  padding: 10px 15px;
  margin: 10px 0 100px 0;
}
</style>

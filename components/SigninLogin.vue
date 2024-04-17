<template>
  <div class="signin-login-wrapper">
    <div class="auth-select-wrapper">
      <button
        :class="['auth-select-button', { active: loginSelection }]"
        @click="loginSelection = true"
      >
        Log in
      </button>
      <button
        :class="['auth-select-button', { active: !loginSelection }]"
        @click="loginSelection = false"
      >
        Sign in
      </button>
    </div>
    <Signup v-if="!user && !loginSelection" />
    <Login v-if="!user && loginSelection" />
  </div>
</template>

<script setup lang="ts">
const { user } = useUser();
const loginSelection = ref(true);
</script>

<style lang="scss" scoped>
.signin-login-wrapper {
  background-color: var(--light-grey-color);
  border-radius: 10px;
  margin: 10px;
  padding: 30px 0;
}

.auth-select-wrapper {
  margin-bottom: 20px;
}

.auth-select-button {
  border: none;
  background-color: transparent;
  font-size: 16px;
  font-weight: 400;
  margin: 0 20px;
}

.active {
  font-weight: 600;
}
</style>

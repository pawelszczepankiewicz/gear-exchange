<template>
  <div class="signin-login-wrapper">
    <div class="auth-select-wrapper">
      <button
        :class="['auth-select-button', { active: loginSelection }]"
        @click="showLoginSection"
      >
        {{ $t('login') }}
      </button>
      <button
        :class="['auth-select-button', { active: newAccountSelection }]"
        @click="showNewAccountSection"
      >
        {{ $t('newAccount') }}
      </button>
    </div>
    <Signup v-if="!user && newAccountSelection" />
    <Login v-if="!user && loginSelection" />
    <ResetPassword v-if="!user && resetSelection" />
    <button
      v-if="!resetSelection && !newAccountSelection"
      class="forgott-password"
      @click="showResetSection"
    >
      {{ $t('forggotPassword') }}
    </button>
  </div>
</template>

<script setup lang="ts">
const { user } = useUser();
const loginSelection = ref(true);
const newAccountSelection = ref(false);
const resetSelection = ref(false);

const showLoginSection = () => {
  loginSelection.value = true;
  newAccountSelection.value = false;
  resetSelection.value = false;
};
const showNewAccountSection = () => {
  loginSelection.value = false;
  newAccountSelection.value = true;
  resetSelection.value = false;
};

const showResetSection = () => {
  loginSelection.value = false;
  newAccountSelection.value = false;
  resetSelection.value = true;
};
</script>

<style lang="scss" scoped>
.signin-login-wrapper {
  background-color: var(--background-color);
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
  color: var(--medium-grey);
  padding: 5px;
}

.active {
  font-weight: 600;
  background-color: var(--filter-background);
  border-radius: 10px;
  color: var(--text-color);
}

.forgott-password {
  border: none;
  background-color: transparent;
  font-style: italic;
  font-size: 12px;
  color: var(--medium-grey);
  margin-top: 10px;
  cursor: pointer;
}
</style>

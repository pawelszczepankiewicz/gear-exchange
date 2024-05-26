<template>
  <form class="login-form" v-if="!user" @submit.prevent>
    <input
      v-if="!passwordReseted"
      type="email"
      name="email-reset"
      id="email-reset"
      v-model="email"
      :placeholder="$t('inputEmail')"
    />
    <p v-else>{{ $t('resetPasswordLinkSent') }}</p>
    <button class="reset-button" @click="passwordReset">
      {{ $t('resetPassword') }}
    </button>
  </form>
</template>

<script setup>
import { sendPasswordResetEmail } from 'firebase/auth';

const email = ref();
const { $auth } = useNuxtApp();
const { user } = useUser();
const passwordReseted = ref(false);

const passwordReset = async () => {
  try {
    await sendPasswordResetEmail($auth, email.value);
    passwordReseted.value = true;
  } catch (error) {
    console.error('Błąd resetowania hasła');
  }
};
</script>

<style lang="scss" scoped>
.login-form {
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 20px;
}

input {
  padding: 7px;
  border-radius: 2px;
  font-family: Roboto, Helvetica, Arial, sans-serif;
  font-size: 14px;
  font-weight: 500;
  background: var(--background-color);
  border: none;
  margin: 0 auto;
  height: 25px;
  width: 200px;
  background: rgba(158, 158, 158, 0.2);
  box-shadow:
    0 2px 2px 0 rgba(0, 0, 0, 0.14),
    0 3px 1px -2px rgba(0, 0, 0, 0.2),
    0 1px 5px 0 rgba(0, 0, 0, 0.12);

  &:focus {
    border: 1px solid var(--accent-color);
    border-radius: 4px;
  }
}

.reset-button {
  @include button-primary;
  display: block;
  border-radius: 10px;
  margin: 0 auto;
  padding: 10px 20px;
  width: 215px;
}

.reset-error-meassage {
  color: var(--warning-color);
  font-style: italic;
  margin: 0;
}
</style>

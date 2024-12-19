<template>
  <form class="login-form" v-if="!user" @submit.prevent="loginUser">
    <input type="email" name="email" id="email" v-model="email" />
    <input
      type="password"
      name="password"
      id="password"
      v-model="password"
      autocomplete="current-password"
    />
    <button class="login-button" type="submit">{{ $t('login') }}</button>
    <p v-if="error" class="login-error-meassage">{{ $t('loginError') }}</p>
  </form>
</template>

<script setup>
const email = ref();
const password = ref();

const { login, error } = useLogin();

const loginUser = async () => {
  try {
    await login(email.value, password.value);
    window.location.reload();
  } catch (error) {
    console.log('Login failed');
  }
};

const { user } = useUser();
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

.login-button {
  @include button-primary;
  display: block;
  border-radius: 10px;
  margin: 0 auto;
  padding: 10px 20px;
  width: 215px;
}

.login-error-meassage {
  color: var(--warning-color);
  font-style: italic;
  margin: 0;
}
</style>

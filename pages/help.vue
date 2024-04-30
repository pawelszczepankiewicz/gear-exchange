<template>
  <div class="help-wrapper">
    <textarea
      name="help"
      id="help"
      v-model="helpText"
      cols="50"
      rows="10"
    ></textarea>
    <button class="help-button" @click="submitHelp">Wyślij</button>
  </div>
</template>

<script setup lang="ts">
import { collection, addDoc } from 'firebase/firestore';
const { user } = useUser();

const helpText = ref('');

const submitHelp = async () => {
  const { $firestore } = useNuxtApp();
  const colRef = collection($firestore, 'help');

  try {
    await addDoc(colRef, {
      help: helpText.value,
      user: user.value.uid,
    });

    helpText.value = '';
  } catch (error) {
    console.error('Error sending help');
  }
};
</script>

<style scoped lang="scss">
.help-wrapper {
  padding: 10px 30px 30px 30px;
  text-align: center;
}

#help {
  margin: 20px 0;
  border: 1px solid var(--light-dark-color);
  border-radius: 10px;
  -webkit-box-sizing: border-box;
  -moz-box-sizing: border-box;
  box-sizing: border-box;
  width: 100%;
}

.help-button {
  @include button-primary;
  padding: 15px 25px;
}
</style>

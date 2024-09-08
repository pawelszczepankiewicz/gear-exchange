<template>
  <div class="help-wrapper">
    <p class="help-sent" v-if="helpSent">Wysłano wiadomość!</p>
    <h1>Jak możemy Ci pomóc?</h1>
    <!-- <textarea
      name="help"
      id="help"
      v-model="helpText"
      cols="50"
      rows="10"
    ></textarea>
    <button class="help-button" @click="submitHelp">Wyślij</button> -->
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Muzovo | Help',
  ogTitle: 'Muzovo | Help',
  description:
    'Jeśli masz jakiś problem z plaftormą lub masz pytania zawsze możesz do nas napisać!',
  ogDescription:
    'Jeśli masz jakiś problem z plaftormą lub masz pytania zawsze możesz do nas napisać!',
  ogImage: 'https://www.muzovo.pl/muzovo-bg.webp',
  twitterCard: 'summary_large_image',
});

import { collection, addDoc, Firestore } from 'firebase/firestore';
const { user } = useUser();
const helpSent = ref(false);
const helpText = ref('');

const submitHelp = async () => {
  const { $firestore } = useNuxtApp();
  const colRef = collection($firestore as Firestore, 'help');

  try {
    if (!user.value) return;

    await addDoc(colRef, {
      help: helpText.value,
      user: user.value.uid,
    });

    helpText.value = '';
    helpSent.value = true;
  } catch (error) {
    console.error('Error sending help');
  }
};
</script>

<style scoped lang="scss">
.help-wrapper {
  padding: 10px 30px 30px 30px;
  text-align: center;
  height: 100vh;
}

.help-sent {
  border: 2px solid green;
  border-radius: 15px;
  text-align: center;
  padding: 10px;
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

<template>
  <textarea
    name="suggestion"
    id="suggestion"
    v-model="suggestionText"
    cols="50"
    rows="10"
  ></textarea>
  <button class="suggestion-button" @click="submitSuggestion">
    {{ $t('send') }}
  </button>
</template>

<script setup lang="ts">
import { collection, addDoc } from 'firebase/firestore';
const { user } = useUser();
const { t } = useI18n();

const suggestionText = ref('');
const emit = defineEmits(['close']);

const submitSuggestion = async () => {
  const { $firestore } = useNuxtApp();
  const colRef = collection($firestore, 'suggestions');

  try {
    await addDoc(colRef, {
      suggestion: suggestionText.value,
      user: user.value.uid,
    });
    emit('close');
    const toastMessages = useState('toastMessages');
    toastMessages.value.push(`${t('sent')}`);
  } catch (error) {
    console.error('Error sending suggestion');
  }
};
</script>

<style scoped lang="scss">
#suggestion {
  margin: 20px 0;
  border: 1px solid var(--light-dark-color);
  border-radius: 10px;
  -webkit-box-sizing: border-box;
  -moz-box-sizing: border-box;
  box-sizing: border-box;
  width: 100%;
  color: var(--text-color);
  background: var(--background-color);
}

.suggestion-button {
  @include button-primary;
  padding: 15px;
}
</style>

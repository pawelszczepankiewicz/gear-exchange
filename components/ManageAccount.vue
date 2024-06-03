<template>
  <div class="account-more-actions-wrapper">
    <p class="theme-text">
      {{ $t('darkMode') }}
      <ThemeToggle class="theme-text-toggle" />
    </p>
    <p @click="showChangeNameModal = true" class="change-name-text">
      {{ $t('chnageDisplayName') }}
    </p>
    <BasicModal
      v-if="showChangeNameModal"
      :modal-title="$t('chnageDisplayName')"
      @confirm="submitUpdateName"
      @cancel="showChangeNameModal = false"
    >
      <p class="username-input-text">{{ $t('minChar') }}</p>
      <input
        class="username-input"
        type="text"
        maxlength="100"
        v-model="newUserName"
        minlength="3"
        @blur="checkUsername"
      />
      <p v-if="usernameError" class="username-input-error">
        {{ $t('inputCorrectValue') }}
      </p>
    </BasicModal>
    <p class="delete-button" @click="showDeleteAccountModal = true">
      {{ $t('deleteAccount') }}
    </p>
    <BasicModal
      v-if="showDeleteAccountModal"
      :modal-title="$t('deleteAccount')"
      @confirm="deleteUser"
      @cancel="showDeleteAccountModal = false"
    >
      {{ $t('sureToDeleteAccount') }}
    </BasicModal>
    <p
      v-if="!user.emailVerified && showVerifyEmailLink"
      class="verify-email-button"
      @click="sendVerifyEmailLink"
    >
      {{ $t('verifyEmail') }}
    </p>
    <p
      class="verify-email-sent"
      v-else-if="!user.emailVerified && !showVerifyEmailLink"
    >
      {{ $t('verifyLinkSent') }}
    </p>
  </div>
</template>

<script setup lang="ts">
import {
  runTransaction,
  query,
  collection,
  getDocs,
  where,
} from 'firebase/firestore';
import { sendEmailVerification, updateProfile } from 'firebase/auth';
const { $auth } = useNuxtApp();
const { t } = useI18n();
const { user } = useUser();

const showDeleteAccountModal = ref(false);
const showChangeNameModal = ref(false);
const showVerifyEmailLink = ref(true);
const newUserName = ref('');
const usernameError = ref(false);

const sendVerifyEmailLink = async () => {
  try {
    showVerifyEmailLink.value = false;
    await sendEmailVerification(user.value);
  } catch (error) {
    console.error('Błąd weryfikacji');
  }
};

const checkUsername = () => {
  const usernameValue = newUserName.value.trim();

  const regex = /^[a-zA-Z]*$/;

  // Replace any non-alphabetic character with an empty string
  if (!regex.test(usernameValue) || usernameValue.length < 3) {
    usernameError.value = true;
    return;
  } else {
    usernameError.value = false;
  }
};

const submitUpdateName = () => {
  if (usernameError.value) return;

  updateProfile($auth.currentUser, {
    displayName: newUserName.value,
  })
    .then(() => {
      const toastMessages = useState('toastMessages');
      newUserName.value = '';
      showChangeNameModal.value = false;
      toastMessages.value.push(t('usernameChanged'));
      window.location.reload();
    })
    .catch((error) => {
      console.log('Error updating profile');
    });
};

const deleteUser = async () => {
  try {
    await runTransaction($firestore, async (transaction) => {
      // Get query snapshot for documents in the 'guitars' collection
      const q = query(
        collection($firestore, 'guitars'),
        where('userId', '==', user.value.uid)
      );
      const querySnapshot = await getDocs(q);

      // Iterate through the query snapshot and update each document's 'archived' field
      querySnapshot.forEach((doc) => {
        // Update the 'archived' field using an increment operation
        transaction.update(doc.ref, { archived: true });
      });
    });
    await user.value.delete();
    console.log('User deleted successfully');
  } catch (error) {
    console.error('Error deleting user');
  }
};
</script>

<style lang="scss" scoped>
.account-more-actions {
  &-wrapper {
    border: 1px solid var(--light-dark-color);
    border-radius: 10px;
    margin: 10px 0;
    display: flex;
    flex-direction: column;
  }

  margin-top: 5px;
}

.theme-text {
  margin: 10px;

  &-toggle {
    margin-left: 5px;
  }
}

.change-name-text {
  cursor: pointer;
  margin: 0 0 0 10px;
  font-style: italic;
  text-decoration: underline;
}

.username-input {
  @include input-primary;
  width: 80%;

  &-text {
    margin: 0 0 10px 0;
    font-style: italic;
    font-size: 14px;
  }

  &-error {
    color: var(--warning-color);
    margin: 5px 0 0 0;
    font-style: italic;
    font-size: 14px;
  }
}

.delete-button {
  padding: 0;
  margin: 10px;
  font-style: italic;
  text-decoration: underline;
  color: var(--warning-color);
  cursor: pointer;
}

.verify-email-button {
  padding: 0;
  margin: 10px;
  font-style: italic;
  text-decoration: underline;
  color: var(--text-color);
  cursor: pointer;
}

.verify-email-sent {
  padding: 0;
  margin: 10px;
  font-style: italic;
  text-decoration: underline;
  color: green;
  text-decoration: none;
}
</style>

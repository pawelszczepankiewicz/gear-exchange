<template>
  <div class="account-more-actions-wrapper">
    <p class="theme-text">
      {{ $t('darkMode') }}
      <ThemeToggle class="theme-text-toggle" />
    </p>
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
import { sendEmailVerification } from 'firebase/auth';

const { user } = useUser();

const showDeleteAccountModal = ref(false);
const showVerifyEmailLink = ref(true);

const sendVerifyEmailLink = async () => {
  try {
    showVerifyEmailLink.value = false;
    await sendEmailVerification(user.value);
  } catch (error) {
    console.error('Błąd weryfikacji');
  }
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

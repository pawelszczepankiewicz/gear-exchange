<template>
  <div :class="['account-sidebar', { 'account-hidden': accoutSidebarHidden }]">
    <div v-if="!loading" class="account-sidebar-items">
      <h2 class="account-title">{{ $t('myAccount') }}</h2>
      <p class="hide-icon" @click="hideAccountSidebar"></p>
      <p class="user-email" v-if="user">{{ user.email }}</p>
      <LocaleSelector class="sidebar-locale-selector" />
      <AddItemModal
        v-if="user && user.emailVerified"
        :button-text="$t('addOffers')"
        :title="$t('addOffers')"
      >
        <AddItemForm />
      </AddItemModal>
      <div class="verify-to-add" v-if="user && !user.emailVerified">
        {{ $t('verifyEmailToAdd') }}
        <p class="verify-to-add-sent">{{ $t('verificationEmailSent') }}</p>
      </div>
      <div v-if="user" class="account-my-itmes">
        <Accordion :label="$t('myOffers')">
          <AccountMyItems />
        </Accordion>
      </div>
      <div v-if="user" class="account-my-itmes">
        <Accordion :label="$t('myFavs')">
          <FavsList />
        </Accordion>
      </div>
      <div v-if="user" class="account-my-messages">
        <Accordion :label="$t('myMessages')" :is-active="true">
          <ChatIcon v-if="user" />
        </Accordion>
      </div>
      <div v-if="user" class="account-more-actions">
        <Accordion :label="$t('manageAccount')">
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
        </Accordion>
      </div>
      <SuggestionCall
        v-if="user"
        :modal-title="$t('whatFunctionalityIsMissing')"
      >
        {{ $t('missingFunctionality') + ' ' }}
      </SuggestionCall>
      <div class="account-auth">
        <SigninLogin v-if="!user" />
      </div>
      <Logout v-if="user" />
    </div>
    <LoadSpinner v-else />
  </div>
</template>

<script setup lang="ts" scoped>
import {
  runTransaction,
  query,
  collection,
  getDocs,
  where,
} from 'firebase/firestore';
import { sendEmailVerification } from 'firebase/auth';

const { user, loading } = useUser();
const { $firestore } = useNuxtApp();

const accoutSidebarHidden = useState('accoutSidebarHidden', () => true);
const showDeleteAccountModal = ref(false);
const showVerifyEmailLink = ref(true);

const hideAccountSidebar = () => {
  accoutSidebarHidden.value = true;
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

const sendVerifyEmailLink = async () => {
  try {
    showVerifyEmailLink.value = false;
    await sendEmailVerification(user.value);
  } catch (error) {
    console.error('Błąd weryfikacji');
  }
};

onMounted(() => {
  if (window.innerWidth > 1000) {
    accoutSidebarHidden.value = false;
  }
});
</script>

<style lang="scss" scoped>
.account-sidebar {
  position: fixed;
  inset: 0 0 0 auto;
  background-color: white;
  width: 100%;
  overflow: auto;
  -webkit-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  -moz-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  transition: 0.3s cubic-bezier(0.36, -0.01, 0, 0.77);
  z-index: 4;

  @include for-tablet() {
    width: 350px;
  }

  @include for-desktop() {
    width: 350px;
  }

  @include hide-scrollbar;
}

.verify-to-add {
  border-radius: 10px;
  font-style: italic;
  margin: 5px 0;
  padding: 15px;
  border: 1px solid var(--light-dark-color);
  color: var(--medium-grey);

  &-sent {
    font-size: 12px;
    margin: 0;
    color: rgb(138, 180, 138);
  }
}

.account-title {
  margin-bottom: 5px;
}

.account-my-itmes,
.account-my-messages {
  margin-top: 5px;
}

.hide-icon {
  position: absolute;
  top: 3px;
  left: 10px;
  background-image: url('@/assets/icons/angle-circle-right-icon.svg');
  width: 30px;
  height: 30px;
  cursor: pointer;
}

.sidebar-locale-selector {
  position: absolute;
  top: 20px;
  right: 10px;
}

.user-email {
  margin: 0 0 20px 0;
}

.account-hidden {
  transform: translateX(100%);
}

.account-sidebar-items {
  display: flex;
  flex-direction: column;
  text-align: center;
  height: 97%;
  padding: 10px;
}

.account-auth {
  margin: auto 0;
}

.delete-button {
  padding: 0;
  margin: 10px 0 0 5px;
  font-style: italic;
  text-decoration: underline;
  color: red;
  cursor: pointer;
}

.account-more-actions {
  margin-top: 5px;
}

.verify-email-button {
  padding: 0;
  margin: 10px 0 0 5px;
  font-style: italic;
  text-decoration: underline;
  color: var(--dark-color);
  cursor: pointer;
}

.verify-email-sent {
  padding: 0;
  margin: 10px 0 0 5px;
  font-style: italic;
  text-decoration: underline;
  color: green;
  text-decoration: none;
}
</style>

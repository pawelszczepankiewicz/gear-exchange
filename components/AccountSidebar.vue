<template>
  <div :class="['account-sidebar', { 'account-hidden': accoutSidebarHidden }]">
    <div v-if="!loading" class="account-sidebar-items">
      <h2 class="account-title">{{ $t('myAccount') }}</h2>
      <p class="hide-icon" @click="hideAccountSidebar"></p>
      <p class="user-name" v-if="user">{{ user.displayName }}</p>
      <p class="user-email" v-if="user">{{ user.email }}</p>
      <LocaleSelector class="sidebar-locale-selector" />
      <AddItemModal
        v-if="user && user.emailVerified"
        :button-text="$t('addOffers')"
        :title="$t('addOffers')"
      >
        <AddItemForm v-if="limitOffers < 11" />
        <div v-else class="limit-offers">
          <p class="limit-offers-text">{{ $t('offersLimit') }}</p>
        </div>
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
        <Accordion :label="$t('myMessages')">
          <ChatIcon v-if="user" />
        </Accordion>
      </div>
      <div v-if="user" class="account-more-actions">
        <Accordion :label="$t('manageAccount')">
          <ManageAccount />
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
const { user, loading } = useUser();

const accoutSidebarHidden = useState('accoutSidebarHidden', () => true);

const hideAccountSidebar = () => {
  accoutSidebarHidden.value = true;
};

const limitOffers = useState('limitOffers');

// onMounted(() => {
//   if (window.innerWidth > 1000) {
//     accoutSidebarHidden.value = false;
//   }
// });
</script>

<style lang="scss" scoped>
.account-sidebar {
  position: fixed;
  inset: 0 0 0 auto;
  background-color: var(--background-color);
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
  filter: invert(var(--invert-value));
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
  font-size: 12px;
  font-style: italic;
  font-weight: 600;
}

.user-name {
  margin: 10px 0 0 0;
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

.account-more-actions {
  margin-top: 5px;
}

.account-auth {
  margin: auto 0;
}

.limit-offers {
  text-align: center;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  &-text {
    font-size: 18px;
    font-style: italic;
    font-weight: 500;
    margin: 0;
  }
}
</style>

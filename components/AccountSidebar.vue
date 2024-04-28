<template>
  <div :class="['account-sidebar', { 'account-hidden': accoutSidebarHidden }]">
    <div v-if="!loading" class="account-sidebar-items">
      <h2 class="account-title">Moje konto</h2>
      <p class="hide-icon" @click="hideAccountSidebar"></p>
      <p class="user-email" v-if="user">{{ user.email }}</p>
      <AddItemModal v-if="user" button-text="Dodaj ofertę" title="Dodaj ofertę">
        <AddItemForm />
      </AddItemModal>
      <div v-if="user" class="account-my-itmes">
        <Accordion label="Moje ogłoszenia">
          <AccountMyItems />
        </Accordion>
      </div>
      <div v-if="user" class="account-my-messages">
        <Accordion label="Wiadomości" :is-active="true">
          <ChatIcon v-if="user" />
        </Accordion>
      </div>
      <div v-if="user" class="account-more-actions">
        <Accordion label="Zarządzaj">
          <button class="delete-button" @click="deleteUser">Usuń konto</button>
        </Accordion>
      </div>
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

onMounted(() => {
  if (window.innerWidth > 1300) {
    accoutSidebarHidden.value = false;
  }
});
</script>

<style lang="scss" scoped>
.account-sidebar {
  position: fixed;
  border-top-left-radius: 25px;
  border-bottom-left-radius: 25px;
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
  @include button-primary;
  padding: 10px 15px;
  margin: 10px 0 100px 5px;
}
</style>

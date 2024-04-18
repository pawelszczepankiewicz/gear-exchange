<template>
  <div :class="['account-sidebar', { 'account-hidden': accoutSidebarHidden }]">
    <div class="account-sidebar-items">
      <h2>Moje konto</h2>
      <p v-if="user">{{ user.email }}</p>
      <Modal v-if="user" button-text="Dodaj ofertę" title="Dodaj ofertę">
        <AddItemForm />
      </Modal>
      <div v-if="user" class="account-my-itmes">
        <Accordion label="Moje ogłoszenia">
          <AccountMyItems />
        </Accordion>
      </div>
      <div class="account-auth">
        <SigninLogin v-if="!user" />
        <Logout v-if="user" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const accoutSidebarHidden = useState('accoutSidebarHidden');

const { user } = useUser();
</script>

<style lang="scss">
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

  @include for-tablet() {
    width: 350px;
  }

  @include for-desktop() {
    width: 350px;
  }
}

.account-hidden {
  transform: translateX(100%);
}

.account-sidebar-items {
  display: flex;
  flex-direction: column;
  text-align: center;
  height: 100%;
}

.account-auth {
  margin-top: auto;
  margin-bottom: 100px;
}
</style>

<template>
  <div :class="['account-sidebar', { hidden: accoutSidebarHidden }]">
    <div class="account-sidebar-title">
      <h2>Moje konto</h2>
      <p v-if="user">{{ user.email }}</p>
      <SigninLogin v-if="!user" />
      <Logout v-if="user" />
      <Modal v-if="user" button-text="Dodaj ofertę" title="Dodaj ofertę">
        <AddItemForm />
      </Modal>
      <div v-if="user" class="account-my-itmes">
        <Accordion label="Moje ogłoszenia">
          <AccountMyItems />
        </Accordion>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const accoutSidebarHidden = useState('accoutSidebarHidden');

const { user } = useUser();
</script>

<style>
.account-sidebar {
  position: fixed;
  border-top-left-radius: 25px;
  border-bottom-left-radius: 25px;
  inset: 0 0 0 auto;
  background-color: var(--light-color);
  width: 350px;
  overflow: auto;
  -webkit-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  -moz-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
}

.account-sidebar-title {
  text-align: center;
}
</style>

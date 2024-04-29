<template>
  <div class="footer-wrapper">
    <ul class="footer-list">
      <li class="footer-link">Regulamin</li>
      <li class="footer-link">Polityka prywatności</li>
      <li class="footer-link">Polityka cookies</li>
      <li class="footer-link">Pomoc</li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.footer-wrapper {
  padding: 10px 10px 60px 10px;
  background-color: var(--light-color);
}

.footer-list {
  padding: 0;
  list-style: none;
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.footer-link {
  font-style: italic;
  margin: 5px 0;
  text-decoration: underline;
  cursor: pointer;
}
</style>

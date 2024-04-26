<template>
  <div>redirecting...</div>
</template>

<script>
export default {
  beforeRouteEnter(to, from, next) {
    next('/');
  },
};
</script>

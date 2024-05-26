<template>
  <div class="add-info">
    <p class="add-info-icon"></p>
    <p class="add-info-text">
      <slot></slot>
    </p>
  </div>
</template>

<style lang="scss" soped>
.add-info {
  flex-basis: 100%;
  display: flex;
  align-items: center;

  &-icon {
    background-image: url('@/assets/icons/info-circle-line-icon.svg');
    filter: invert(var(--invert-value));
    background-repeat: no-repeat;
    width: 20px;
    min-width: 20px;
    height: 20px;
    margin: 5px;
  }
  &-text {
    margin: 0;
    font-style: italic;
    font-size: 14px;
  }
}
</style>

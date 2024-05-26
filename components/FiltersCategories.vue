<template>
  <div class="categories-slider">
    <ul class="categories-slider-list">
      <li class="categories-slider-list-item">{{ $t('guitars') }}</li>
      <li class="categories-slider-list-item soon" :data-content="$t('soon')">
        {{ $t('soundSystem') }}
      </li>
      <li class="categories-slider-list-item soon" :data-content="$t('soon')">
        {{ $t('studio') }}
      </li>
      <li class="categories-slider-list-item soon" :data-content="$t('soon')">
        {{ $t('accessories') }}
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.categories-slider {
  &-list {
    display: flex;
    list-style: none;
    gap: 5px;
    padding: 0;
    cursor: pointer;
    font-weight: 600;
    overflow: auto;
    @include hide-scrollbar;

    @include for-tablet {
      @include style-scrollbar;
    }

    &-item {
      position: relative;
      border: 1px solid var(--light-dark-color);
      border-radius: 10px;
      padding: 10px;
      line-height: 10px;
      margin-bottom: 5px;
    }
  }
}

.soon {
  color: var(--light-dark-color);
  font-weight: 400;
  cursor: auto;
  background-color: var(--button-background);
  filter: invert(var(--invert-value));

  &::after {
    content: attr(data-content);
    color: var(--text-color);
    filter: invert(var(--invert-value));
    background-color: rgb(0, 0, 0, 0.1);
    padding: 3px;
    border-radius: 5px;
    font-size: 12px;
    font-weight: 600;
    position: absolute;
    text-align: center;
    white-space: nowrap;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%) rotate(-5deg);
  }
}
</style>

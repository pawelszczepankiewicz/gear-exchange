<template>
  <label class="switch">
    <span class="sun"></span>
    <span class="moon"></span>
    <input type="checkbox" class="input" v-model="checked" />
    <span class="slider"></span>
  </label>
</template>

<script setup>
const { theme, toggleTheme, setTheme } = useTheme();
const checked = ref(false);

if (theme.value == 'light') {
  checked.value = false;
} else {
  checked.value = true;
}

watch(checked, () => toggleTheme());
</script>

<style scoped lang="scss">
.switch {
  position: relative;
  display: inline-block;
  width: 64px;
  height: 24px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--light-color);
  transition: 0.4s;
  border-radius: 30px;
}

.slider:before {
  position: absolute;
  content: '';
  height: 20px;
  width: 20px;
  border-radius: 20px;
  left: 2px;
  bottom: 2px;
  z-index: 2;
  background-color: #b6b6b6;
  transition: 0.4s;
}

.sun {
  position: absolute;
  top: 5px;
  left: 45px;
  z-index: 1;
  width: 14px;
  height: 14px;
  background-image: url('@/assets/icons/day-sunny-icon.svg');
}

.moon {
  position: absolute;
  top: 5px;
  left: 5px;
  z-index: 1;
  width: 14px;
  height: 14px;
  background-image: url('@/assets/icons/moon-line-icon.svg');
}

.sun {
  animation: rotate 15s linear infinite;
}

@keyframes rotate {
  0% {
    transform: rotate(0);
  }

  100% {
    transform: rotate(360deg);
  }
}

.moon {
  animation: tilt 5s linear infinite;
}

@keyframes tilt {
  0% {
    transform: rotate(0deg);
  }

  25% {
    transform: rotate(-10deg);
  }

  75% {
    transform: rotate(10deg);
  }

  100% {
    transform: rotate(0deg);
  }
}

.input:checked + .slider {
  background-color: var(--medium-grey);
}

.input:focus + .slider {
  box-shadow: 0 0 1px var(--medium-grey);
}

.input:checked + .slider:before {
  transform: translateX(40px);
}
</style>

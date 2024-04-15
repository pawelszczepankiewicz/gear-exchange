<template>
    <div>
        <button class="modal-button" @click="open = true">
            <h3>{{ buttonText }}</h3>
        </button>
        <Teleport to="body">
            <div v-if="open" class="backdrop">
            </div>
            <div v-if="open" class="modal">
                <h4 class="modal-title">{{ title }}</h4>
                <CloseButton class="close-button" @click="open = false" />
                <slot></slot>
            </div>
        </Teleport>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    title: string,
    buttonText: string
}>()

const open = ref(false)
</script>

<style scoped>
.modal-button {
    background-color: var(--light-grey-color);
    color: var(--dark-color);
    border-radius: 10px;
    cursor: pointer;
    margin: 5px;
    padding: 0 18px;
    width: 95%;
    text-align: left;
    border: none;
}

.backdrop {
    position: fixed;
    z-index: 998;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.2);
    backdrop-filter: blur(3px);
}

.modal {
    position: fixed;
    z-index: 999;
    top: 30%;
    left: 50%;
    width: 300px;
    background-color: var(--light-color);
    padding: 10px;
    border-radius: 10px;
}

.modal-title {
    margin: 5px 0 20px 0;
}

.close-button {
    position: absolute;
    right: 10px;
    top: 10px;
}
</style>

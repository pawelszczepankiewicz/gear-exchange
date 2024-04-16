// useUiState.ts
import { ref, computed } from 'vue';

export default function useUiState() {
    const isAddItemModalOpen = ref(false);

    const openAddItemModal = () => {
        isAddItemModalOpen.value = true;
    };
    const closeAddItemModal = () => {
        isAddItemModalOpen.value = false;
    };

    // Computed properties to expose the state of each modal
    const addItemModalState = computed(() => isAddItemModalOpen.value);

    // Expose the methods and computed properties to the component using this composable
    return {
        addItemModalState,
        openAddItemModal,
        closeAddItemModal
    };
}
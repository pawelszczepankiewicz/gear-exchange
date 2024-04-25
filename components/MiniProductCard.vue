<template>
  <div class="mini-product-card">
    <div class="mini-image-wrapper">
      <img
        v-if="product.images?.[0]?.url"
        class="mini-product-image"
        :src="product.images[0].url"
        alt="Guitar"
      />
      <img
        v-else
        class="mini-product-image"
        src="/assets/stock-guitar.jpg"
        alt="Guitar"
      />
    </div>
    <div class="mini-product-description">
      <div class="mini-product-title" :class="{ archived: product.archived }">
        {{ truncatedProductName }}
      </div>
      <div class="mini-product-price" :class="{ archived: product.archived }">
        {{ product.price.amount + getCurrency(product.price.currency) }}
      </div>
    </div>
    <div v-if="!product.archived" class="modify-product">
      <p class="edit-product" @click="showEditModal = true"></p>
      <BasicModal
        v-if="showEditModal"
        modal-title="Edytuj"
        :show-buttons="false"
        @cancel="closeEditModal"
      >
        <EditItemForm
          :product="product"
          @edit-complete="(data) => editProduct(data)"
          @cancel="closeEditModal"
        />
        <div class="cancel-button-wrapper">
          <button class="cancel-button" @click="closeEditModal">Anuluj</button>
        </div>
      </BasicModal>
      <p class="delete-product" @click="confirmDelete"></p>
      <BasicModal
        v-if="showDeleteModal"
        title="Usuń"
        @confirm="deleteProduct(product)"
        @cancel="closeDeleteModal"
      >
        Napewno chcesz usunąć ogłoszenie?
      </BasicModal>
    </div>
    <div class="archived-product" v-else>Nieaktywne</div>
  </div>
</template>

<script setup lang="ts">
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { getStorage, ref as fbRef, deleteObject } from 'firebase/storage';

const props = defineProps({
  seed: {
    type: Number,
    required: true,
  },
  product: {
    type: Object,
    required: true,
  },
});

const showDeleteModal = ref(false);
const showEditModal = ref(false);

const confirmDelete = () => {
  showDeleteModal.value = true;
};

const closeDeleteModal = () => {
  showDeleteModal.value = false;
};

const closeEditModal = () => {
  showEditModal.value = false;
};

const truncatedProductName = computed(() => {
  return props.product.name.length > 40
    ? props.product.name.slice(0, 40) + '...'
    : props.product.name;
});

const { $firestore } = useNuxtApp();

const editProduct = async (newProductData) => {
  const colRef = doc($firestore, 'guitars', props.product.id);
  await updateDoc(colRef, newProductData);
  closeEditModal();
};
const deleteProduct = async (product) => {
  await updateDoc(doc($firestore, 'guitars', product.id), {
    archived: true,
  });

  // await deleteDoc(doc($firestore, 'guitars', product.id));

  // const storage = getStorage();

  // product.images.forEach((image) => {
  //   // Create a reference to the file to delete
  //   const desertRef = fbRef(storage, image.path);

  //   // Delete the file
  //   deleteObject(desertRef)
  //     .then(() => {
  //       console.log('Deleted!');
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // });

  closeDeleteModal();
};
</script>

<style lang="scss" scoped>
.mini-product-card {
  position: relative;
  display: flex;
  color: var(--dark-color);
  padding: 10px;
  margin: 10px 0 0 0;
  border-radius: 10px;
  border: 1px solid var(--light-dark-color);
}
.mini-image-wrapper {
  width: 100px;
  min-width: 100px;
  margin-right: 10px;
}

.mini-product-image {
  max-width: 100%;
  width: 100px;
  height: 100px;
  border-radius: 25%;
  object-fit: cover;
}

.mini-product-title {
  font-size: 16px;
  font-weight: 600;
  word-wrap: break-word;
  margin: 0 0 5px 0;
}

.mini-product-price {
  display: inline-block;
  border: 1px solid var(--dark-color);
  border-radius: 5px;
  padding: 2px 5px;
  margin-bottom: 10px;
  font-weight: 600;
  font-size: 12px;
}

.modify-product {
  position: absolute;
  display: flex;
  gap: 10px;
  right: 15px;
  bottom: 0;
  cursor: pointer;
}

.archived-product {
  position: absolute;
  right: 15px;
  bottom: 15px;
  font-size: 14px;
  font-style: italic;
  border: 1px solid var(--light-dark-color);
  border-radius: 10px;
  padding: 5px;
}

.archived {
  color: var(--light-dark-color);
  border-color: var(--light-dark-color);
}

.edit-product {
  background-image: url('@/assets/icons/edit-box-icon.svg');
  width: 20px;
  height: 20px;
}

.cancel-button {
  &-wrapper {
    width: 100%;
    text-align: center;
  }

  @include button-primary;
  padding: 10px 15px;
  width: 96%;
}

.delete-product {
  background-image: url('@/assets/icons/close-square-line-icon.svg');
  width: 20px;
  height: 20px;
}
</style>

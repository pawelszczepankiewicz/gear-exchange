<template>
  <div class="mini-product-card">
    <div class="mini-image-wrapper">
      <img
        class="mini-product-image"
        :src="`https://picsum.photos/seed/${seed + 1}/100`"
        alt="Guitar"
      />
    </div>
    <div class="mini-product-description">
      <div class="mini-product-title">{{ product.name }}</div>
      <div class="mini-product-price">
        {{ product.price.amount + product.price.currency }}
      </div>
    </div>
    <div class="modify-product">
      <p class="edit-product" @click="editProduct(product)"></p>
      <p class="delete-product" @click="deleteProduct(product)"></p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { getStorage, ref, deleteObject } from 'firebase/storage';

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

const { $firestore } = useNuxtApp();
const storage = getStorage();

const editProduct = async (product) => {
  const colRef = doc($firestore, 'guitars', product.id);
  await updateDoc(colRef, {
    name: 'Updated name',
  });
  console.log('EDIT');
};
const deleteProduct = async (product) => {
  await deleteDoc(doc($firestore, 'guitars', product.id));

  // Deleta alos the pictures
  // // Create a reference to the file to delete
  // const desertRef = ref(storage, 'images/desert.jpg');
  // // Delete the file
  // deleteObject(desertRef).then(() => {
  //   // File deleted successfully
  // }).catch((error) => {
  //   // Uh-oh, an error occurred!
  // });

  console.log('DELETE', product);
};
</script>

<style>
.mini-product-card {
  position: relative;
  display: flex;
  color: var(--dark-color);
  padding: 10px;
  margin: 10px;
  border-radius: 10px;
  -webkit-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  -moz-box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
  box-shadow: 3px 6px 19px -8px rgba(66, 68, 90, 1);
}
.mini-image-wrapper {
  width: 100px;
  min-width: 100px;
  margin-right: 10px;
}

.mini-product-image {
  max-width: 100%;
  border-radius: 25%;
}

.mini-product-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0 10px 5px 0;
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
  right: 20px;
  bottom: 0;
  cursor: pointer;
}

.edit-product {
  background-image: url('@/assets/icons/edit-box-icon.svg');
  width: 25px;
  height: 25px;
}

.delete-product {
  background-image: url('@/assets/icons/close-square-line-icon.svg');
  width: 25px;
  height: 25px;
}
</style>

<template>
  <div class="add-images-wrapper">
    <div
      class="added-images-wrapper"
      v-for="(image, index) in images"
      :key="index"
    >
      <img
        class="added-image"
        :key="index"
        :src="image.url"
        width="100"
        height="100"
        alt="Uploaded Image"
        @click="setAsMainImage(index)"
      />
      <button
        class="remove-button"
        type="button"
        @click="removeImage(index)"
      ></button>
      <!-- <button
        class="rotation-button"
        type="button"
        @click="(event) => rotateImage(image, index, event)"
      ></button> -->
    </div>
    <label class="custom-label" for="file-upload"></label>
    <input
      id="file-upload"
      class="add-image-button"
      type="file"
      @change="handleFileUpload"
      multiple
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
  getStorage,
  ref as storageRef,
  uploadBytesResumable,
  getDownloadURL,
} from 'firebase/storage';

const props = defineProps({
  product: {
    type: Object,
  },
});

const storage = getStorage();
const { user } = useUser();

const images = ref([]);
const mainFailsList = ref();

const emits = defineEmits(['images-uploaded']);

onMounted(() => {
  if (props.product) {
    images.value = props.product.images.map((img) => {
      return {
        path: img.path,
        url: img.url,
      };
    });
  }
});

const rotateImage = async (image, index, event) => {
  // console.log(mainFailsList.value);
};

const removeImage = (index) => {
  images.value.splice(index, 1);
  emits('images-uploaded', images.value);
};

const handleFileUpload = async (event: Event) => {
  if (!user.value) return;

  const files = (event.target as HTMLInputElement).files;
  if (!files) return;

  const updatedFiles: File[] = [];

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const newName = `${Date.now()}_${file.name}`;
    const updatedFile = new File([file], newName, { type: file.type });
    updatedFiles.push(updatedFile);
  }

  mainFailsList.value = updatedFiles;
  if (!mainFailsList.value || mainFailsList.value.length === 0) return;

  uploadFilesToDatabase(mainFailsList.value);
};

const uploadFilesToDatabase = async (fileList) => {
  let completedUploads = 0;

  for (let i = 0; i < fileList.length; i++) {
    const file = fileList[i];
    const fileRef = storageRef(
      storage,
      `images/${user.value.uid}/${file.name}`
    );
    const metadata = {
      contentType: file.type,
    };

    const resizedBlob = await optimizeImageSize(file, 1000, 1000);
    const uploadTask = uploadBytesResumable(fileRef, resizedBlob, metadata);

    // Listen for state changes, errors, and completion of the upload.
    uploadTask.on(
      'state_changed',
      (snapshot) => {
        // Get task progress, including the number of bytes uploaded and the total number of bytes to be uploaded
        const progress =
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        // console.log('Upload is ' + progress + '% done');
        switch (snapshot.state) {
          case 'paused':
            // console.log('Upload is paused');
            break;
          case 'running':
            // console.log('Upload is running');
            break;
        }
      },
      (error) => {
        // Handle upload errors
        console.error('Error uploading file:', error);
      },
      () => {
        // Upload completed successfully, now we can get the download URL
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          // console.log('File available at', downloadURL);
          // Add the uploaded image to the images array
          images.value.push({ name: file.name, url: downloadURL });
          completedUploads++;

          // Emit the 'images-uploaded' event with the uploaded images array
          if (completedUploads === fileList.length) {
            emits('images-uploaded', images.value);
          }
        });
      }
    );
  }
};

const setAsMainImage = (index: number) => {
  if (index !== 0) {
    // Swap the clicked image with the first image
    const clickedImage = images.value[index];
    images.value.splice(index, 1);
    images.value.unshift(clickedImage);

    // Emit the 'images-uploaded' event with the updated images array
    emits('images-uploaded', images.value);
  }
};
</script>

<style lang="scss" scoped>
.add-images-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.added-images-wrapper {
  position: relative;
}

.added-image {
  border-radius: 10px;
  object-fit: cover;
  position: relative;
  transition: transform 0.2s;

  &:hover {
    transform: scale(105%);
  }
}

.custom-label {
  width: 100px;
  min-width: 100px;
  height: 100px;
  border: 1px solid var(--medium-grey);
  border-radius: 10px;
  cursor: pointer;
  background-image: url('@/assets/icons/plus-round-line-icon.svg');
  filter: invert(var(--invert-value));
  background-size: 30%;
  background-repeat: no-repeat;
  background-position: center;

  &:hover {
    background-color: var(--light-grey-color);
  }
}

.add-image-button {
  display: none;
}

.remove-button {
  background-image: url('@/assets/icons/close-line-icon.svg');
  width: 20px;
  height: 20px;
  position: absolute;
  bottom: 5px;
  left: 3px;
  background-color: transparent;
  border: none;
  background-repeat: no-repeat;
  background-position: center;
  background-size: 90%;
  cursor: pointer;
}

.rotation-button {
  background-image: url('@/assets/icons/reload-icon.svg');
  width: 20px;
  height: 20px;
  position: absolute;
  bottom: 5px;
  right: 3px;
  background-color: transparent;
  border: none;
  background-repeat: no-repeat;
  background-position: center;
  background-size: 90%;
  cursor: pointer;
}
</style>

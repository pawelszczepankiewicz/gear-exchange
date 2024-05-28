<template>
  <div class="add-images-wrapper">
    <div
      class="added-images-wrapper"
      v-for="(image, index) in tempImages"
      :key="index"
    >
      <img
        class="added-image"
        :key="index"
        :src="image.url"
        width="100"
        height="100"
        alt="Uploaded Image"
      />
      <button
        class="remove-button"
        type="button"
        @click="removeTempImage(image)"
      ></button>
      <button
        class="rotation-button"
        type="button"
        @click="rotateImage(image)"
      ></button>
    </div>
    <label class="custom-label" for="file-upload"></label>
    <input
      id="file-upload"
      class="add-image-button"
      type="file"
      @change="handleFileUpload"
      multiple
    />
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
    </div>
    <button
      class="upload-button"
      type="button"
      @click="uploadImagesToDb"
    ></button>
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
const tempImages = ref([]);
const mainFailsList = ref([]);
const tempFailsList = ref([]);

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

const rotateImage = async (image) => {
  const refrenceFile = tempFailsList.value.find(
    (file) => file.name == image.newName
  );

  const blob = await rotateImageFile(refrenceFile);

  const temImgIndex = tempImages.value
    .map((img) => img.name)
    .indexOf(image.name);

  tempImages.value[temImgIndex] = {
    url: URL.createObjectURL(blob),
    name: image.name,
    newName: image.newName,
  };

  const temFileIndex = tempFailsList.value
    .map((file) => file.name)
    .indexOf(image.newName);

  tempFailsList.value[temFileIndex] = new File([blob], image.newName, {
    type: refrenceFile.type,
  });
};

const removeTempImage = (image) => {
  tempImages.value = tempImages.value.filter(
    (img) => img.newName != image.newName
  );

  tempFailsList.value = tempFailsList.value.filter(
    (img) => img.name != image.newName
  );
};

const rotateImageFile = async (file: File) => {
  const img = document.createElement('img');
  img.src = URL.createObjectURL(file);

  await new Promise((resolve) => {
    img.onload = resolve;
  });

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = img.height; // Swap width and height to rotate 90 degrees
  canvas.height = img.width;

  // Rotate the image 90 degrees
  ctx?.rotate(Math.PI / 2);
  ctx?.translate(0, -canvas.width); // Adjusting position to avoid cropping
  ctx?.drawImage(img, 0, 0);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, file.type)
  );

  if (!blob) {
    throw new Error('Blob conversion failed');
  }

  return blob;
};

const handleFileUpload = async (event: Event) => {
  if (!user.value) return;

  const files = (event.target as HTMLInputElement).files;
  if (!files) return;

  const updatedFiles: File[] = await Promise.all(
    Array.from(files).map(async (file) => {
      const newName = `${Date.now()}_${file.name}`;

      tempImages.value.push({
        name: file.name,
        newName: newName,
        url: URL.createObjectURL(file),
      });

      return new File([file], newName, { type: file.type });
    })
  );

  tempFailsList.value = updatedFiles;
};

const removeImage = (index) => {
  images.value.splice(index, 1);
  emits('images-uploaded', images.value);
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

const uploadImagesToDb = () => {
  mainFailsList.value.push(...tempFailsList.value);
  tempFailsList.value = [];
  tempImages.value = [];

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

.upload-button {
  width: 100px;
  min-width: 100px;
  height: 100px;
  border: 1px solid var(--medium-grey);
  border-radius: 10px;
  cursor: pointer;
  background-image: url('@/assets/icons/cloud-data-upload-icon.svg');
  filter: invert(var(--invert-value));
  background-size: 30%;
  background-repeat: no-repeat;
  background-position: center;
  background-color: transparent;

  &:hover {
    background-color: var(--light-grey-color);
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

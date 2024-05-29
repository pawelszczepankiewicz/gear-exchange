<template>
  <div>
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
          @click="setAsMainImageTemp(index)"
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
    </div>
  </div>
</template>

<script setup lang="ts">
const { user } = useUser();

const tempImages = ref([]);
const tempFailsList: Ref<File[]> = ref([]);

const emits = defineEmits(['images-uploaded']);

const handleFileUpload = async (event: Event) => {
  if (!user.value) return;

  const files = (event.target as HTMLInputElement).files;
  if (!files) return;

  await Promise.all(
    Array.from(files).map(async (file) => {
      const fileName = `${Date.now()}_${file.name}`;

      tempImages.value.push({
        name: fileName,
        url: URL.createObjectURL(file),
      });

      tempFailsList.value.push(new File([file], fileName, { type: file.type }));
    })
  );

  emitImages();
};

const rotateImage = async (image) => {
  const refrenceFile = tempFailsList.value.find(
    (file) => file.name == image.name
  );

  const blob = await rotateImageFile(refrenceFile);

  const temImgIndex = tempImages.value
    .map((img) => img.name)
    .indexOf(image.name);

  tempImages.value[temImgIndex] = {
    url: URL.createObjectURL(blob),
    name: image.name,
  };

  const temFileIndex = tempFailsList.value
    .map((file) => file.name)
    .indexOf(image.name);

  tempFailsList.value[temFileIndex] = new File([blob], image.name, {
    type: refrenceFile.type,
  });

  emitImages();
};

const removeTempImage = (image) => {
  tempImages.value = tempImages.value.filter((img) => img.name != image.name);

  tempFailsList.value = tempFailsList.value.filter(
    (img) => img.name != image.name
  );

  emitImages();
};

const setAsMainImageTemp = (index: number) => {
  if (index !== 0) {
    const clickedImage = tempImages.value[index];
    tempImages.value.splice(index, 1);
    tempImages.value.unshift(clickedImage);

    const fileToMove = tempFailsList.value[index];
    tempFailsList.value.splice(index, 1);
    tempFailsList.value.unshift(fileToMove);

    emitImages();
  }
};

const emitImages = () => {
  emits('images-uploaded', tempFailsList.value);

  console.log(tempImages.value);
  console.log(tempFailsList.value);
};
</script>

<style lang="scss" scoped>
h6 {
  margin: 10px 0 5px 0;
}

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

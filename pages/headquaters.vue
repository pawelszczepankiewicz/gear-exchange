<template>
  <div class="headquaters">
    <div class="menu-bar">
      <p class="menu-item" @click="setActive('suggestions')">Suggestions</p>
      <p class="menu-item" @click="setActive('help')">Help</p>
      <p class="menu-item" @click="setActive('images')">Images</p>
    </div>
    <div v-if="active == 'suggestions'" class="main-content">
      <div v-for="suggestion in suggestionsCollection" class="suggestion-card">
        <p class="suggestion-card-id">Suggestion ID: {{ suggestion.id }}</p>
        <p class="suggestion-card-user">User ID: {{ suggestion.user }}</p>
        <p class="suggestion-card-suggestion">{{ suggestion.suggestion }}</p>
      </div>
    </div>
    <div v-if="active == 'help'" class="main-content">
      <div class="suggestion-card">
        <p>No items!</p>
      </div>
    </div>
    <div v-if="active == 'images'" class="main-content">
      <button class="get-img-button" @click="getProducts">Get products!</button>
      <div class="suggestion-card images-card">
        <div>
          <h2>Unused images</h2>
          <div
            v-for="image in allImagesPaths.filter(
              (img) => !getGuitarImages(guitarsCollection).includes(img)
            )"
          >
            <p
              v-if="!deletedItems.includes(image)"
              @click="deleteStorageItem(image)"
              class="paths"
              :class="{ strikethrough: deletedItems.includes(image) }"
            >
              {{ image }}
            </p>
          </div>
        </div>
        <hr v-if="guitarsCollection">
        <div v-if="guitarsCollection">
          <h2>Existing images</h2>
          <div>
            <button class="show-archived-button" @click="toggleArchived">Toggle archived</button>
            <p
              v-if="guitarsCollection"
              class="paths"
              v-for="guitar in guitarsCollection"
            >
            <div v-if="guitar.archived == showArchived">
              <p class="paths-name">{{ guitar.name }} | archived: {{ guitar.archived }}</p>
              <p class="paths-url" @click="askForDelete(image, guitar)"  v-for="image in guitar.images">{{ image.path }}</p>
            </div>
            </p>
          </div>
        </div>
        <hr  v-if="allImagesPaths.length > 0">
        <div v-if="allImagesPaths.length > 0">
          <h2>All images in storage</h2>
          <div v-for="image in allImagesPaths">
            <p class="paths">{{ image }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { collection, query, getDocs, doc, arrayRemove, updateDoc, Firestore } from 'firebase/firestore';
import {
  getStorage,
  ref as storageRef,
  listAll,
  deleteObject,
} from 'firebase/storage';

const { $firestore } = useNuxtApp();

const guitarsCollection = ref();
const allImagesPaths = ref<string[]>([]);
const deletedItems = ref<string[]>([]);
const suggestionsCollection = ref<{ id: string; user: string; suggestion: string; }[]>([]);
const active = ref('suggestions');

definePageMeta({
  middleware: () => {
    if (true) {
      console.log('Strictly forbidden.');
      return navigateTo('/');
    } else {
      return;
    }
  },
});

const getGuitarImages = (gitCollection: any[]) => {
  if (!gitCollection) return [];
  let allImages: any[] = [];

  gitCollection.forEach((git: { images: any[]; }) => {
    git.images.forEach((image: { path: any; }) => {
      allImages.push(image.path);
    });
  });
  
  return allImages;
};

const showArchived = ref(true);
const toggleArchived = () => {
  showArchived.value = !showArchived.value;
}

const getProducts = async () => {
  const colRefSugg = collection($firestore as Firestore, 'guitars');

  try {
    let docSnap;

    const q = query(colRefSugg);
    docSnap = await getDocs(q);

    let docs: { id: string; }[] = [];
    docSnap.docs.forEach((doc) => {
      docs.push({ ...doc.data(), id: doc.id });
    });
    guitarsCollection.value = docs;
  } catch (error) {
    console.error(error);
    suggestionsCollection.value = [];
  }
  try {
    getStorageImageItems();
  } catch (error) {
    console.error(error);
  }
};

const getStorageImageItems = async () => {
  const storage = getStorage();
  const listRef = storageRef(storage, 'images');
  
  // Find all the prefixes and items.
  listAll(listRef)
    .then((res) => {
      res.prefixes.forEach((folderRef) => {
        // All the prefixes under listRef.
        listAll(folderRef).then((res) => {
          res.items.forEach((itemRef: { fullPath: string; }) => {
            allImagesPaths.value.push(itemRef.fullPath);
          });
        });
      });
    })
    .catch((error) => {
      console.error('Error!', error);
    });
};

const deleteStorageItem = (fullPath: string) => {
  deletedItems.value.push(fullPath);

  const storage = getStorage();
  const desertRef = storageRef(storage, fullPath);

  deleteObject(desertRef)
    .then(() => {
      console.log('Deleted!');
    })
    .catch((error) => {
      console.log('Error!');
    });
};

const setActive = (value: string) => {
  active.value = value;
};

const askForDelete = (image: { path: string; }, guitar: { id: string; }) => {
  if (confirm(`Are you sure you want to delete this image? \n ${image.path}`)) {
    const colRef = doc($firestore as Firestore, 'guitars', guitar.id);
    
    try {
      deleteStorageItem(image.path);
      updateDoc(colRef, { images: arrayRemove(image) });
    } catch (error) {
      console.error('Cannot delete.');
    }
  }
};

  // Add all filters
  // const colRef = collection($firestore, 'filters');
  // for (const filter of filtersConstantData) {
  //   await addDoc(colRef, filter);
  // }

 

onMounted(async () => {
  const colRefSugg = collection($firestore as Firestore, 'suggestions');

  try {
    let docSnap;

    const q = query(colRefSugg);
    docSnap = await getDocs(q);

    let docs: SuggestionWithId[] = [];

    docSnap.docs.forEach((doc) => {
      docs.push({ ...doc.data() as Suggestion, id: doc.id });
    });
    
    suggestionsCollection.value = docs ;
  } catch (error) {
    console.error(error);
    suggestionsCollection.value = [];
  }
});
</script>

<style scoped lang="scss">
.headquaters {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-template-rows: repeat(5, 1fr);
  grid-column-gap: 0px;
  grid-row-gap: 0px;
}
.menu-bar {
  grid-area: 1 / 1 / 6 / 2;
}
.menu-item {
  cursor: pointer;
  border: 1px solid var(--text-color);
  text-align: center;
  margin: 10px;
  border-radius: 10px;
  padding: 5px;
  &:hover {
    background-color: var(--button-background);
    color: var(--button-border);
  }
}
.main-content {
  grid-area: 1 / 2 / 6 / 6;
}
.suggestion-card {
  border: 1px solid var(--text-color);
  border-radius: 10px;
  padding: 10px;
  margin: 10px;

  &-id {
    color: var(--dark-blue);
    filter: invert(var(--invert-value));
    margin: 0 0 5px 0;
    font-weight: 600;
  }

  &-user {
    margin: 0;
    font-size: 14px;
    font-style: italic;
  }

  &-suggestion {
    text-align: justify;
  }
}

.images-card {
  padding: 0 30px 30px 30px;
}

.get-img-button {
  @include button-primary;
  margin: 10px;
  padding: 10px 20px;
}

.show-archived-button {
  @include button-primary;
  padding: 10px;
}

.paths {
  margin: 0;
  font-size: 12px;
  cursor: pointer;

  &-name {
    font-size: 14px;
    margin: 10px 0 3px 0;
    font-weight: 600;
  }

  &-url {
    margin: 0;
  }
}

.strikethrough {
  text-decoration: line-through;
  color: red;
}
</style>

import {
  getStorage,
  ref as storageRef,
  uploadBytesResumable,
  getDownloadURL,
} from 'firebase/storage';

export default async function uploadFilesToDatabase(fileList: File[]) {
  const storage = getStorage();
  const { user } = useUser();

  const images: Ref<{ name: string; url: string }[]> = ref(
    new Array(fileList.length).fill(null)
  );

  // Create a list of promises for each file upload
  const uploadPromises = fileList.map((file, index) => {
    return new Promise<void>(async (resolve, reject) => {
      if (!user.value) return;

      const fileRef = storageRef(
        storage,
        `images/${user.value.uid}/${file.name}`
      );
      const metadata = {
        contentType: file.type,
      };

      try {
        // Optimize the image size
        const resizedBlob: Blob = await optimizeImageSize(file, 1000, 1000);

        // Start the upload
        const uploadTask = uploadBytesResumable(fileRef, resizedBlob, metadata);

        // Listen for state changes, errors, and completion of the upload.
        uploadTask.on(
          'state_changed',
          (snapshot) => {
            // Monitor the progress if needed
          },
          (error) => {
            console.error('Error uploading file:', error);
            reject(error);
          },
          async () => {
            try {
              const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
              images.value[index] = { name: file.name, url: downloadURL };
              resolve();
            } catch (error) {
              console.error('Error getting download URL:', error);
              reject(error);
            }
          }
        );
      } catch (error) {
        console.error('Error processing file:', error);
        reject(error);
      }
    });
  });

  // Wait for all upload tasks to complete
  await Promise.all(uploadPromises);

  // Return the images array
  return images.value;
}

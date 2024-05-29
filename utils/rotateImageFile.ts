export default async function rotateImageFile(file: File): Promise<Blob> {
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
}

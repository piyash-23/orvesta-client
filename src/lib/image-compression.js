export async function compressProfileImage(file, maxSizeKB = 30) {
  if (!file || !file.type.startsWith("image/")) {
    throw new Error("Please select a valid image");
  }

  const maxBytes = maxSizeKB * 1024;
  const objectUrl = URL.createObjectURL(file);

  try {
    const img = new Image();

    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = () =>
        reject(
          new Error("Unable to decode this image. Please select JPG or PNG."),
        );
      img.src = objectUrl;
    });

    let maxDimension = 512;

    while (maxDimension >= 64) {
      const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));

      const canvas = document.createElement("canvas");

      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));

      const ctx = canvas.getContext("2d");

      if (!ctx) {
        throw new Error("Image processing is not supported");
      }

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      for (let quality = 0.9; quality >= 0.1; quality -= 0.05) {
        const blob = await new Promise((resolve) => {
          canvas.toBlob(resolve, "image/webp", quality);
        });

        if (blob && blob.size <= maxBytes) {
          return new File([blob], `profile-${Date.now()}.webp`, {
            type: "image/webp",
          });
        }
      }

      maxDimension = Math.floor(maxDimension * 0.8);
    }

    throw new Error("Unable to compress image below 30 KB");
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

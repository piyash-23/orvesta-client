export async function compressProfileImage(file, maxSizeKB = 30) {
  if (!file.type.startsWith("image/")) {
    throw new Error("Invalid image file");
  }

  const bitmap = await createImageBitmap(file);

  let maxDimension = 256;
  const maxBytes = maxSizeKB * 1024;

  try {
    while (maxDimension >= 64) {
      const scale = Math.min(
        1,
        maxDimension / Math.max(bitmap.width, bitmap.height),
      );

      const canvas = document.createElement("canvas");

      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));

      const ctx = canvas.getContext("2d");

      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

      for (let quality = 0.85; quality >= 0.15; quality -= 0.05) {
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
    bitmap.close();
  }
}

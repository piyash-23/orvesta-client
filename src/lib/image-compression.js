export async function compressProfileImage(file, maxSizeKB = 30) {
  if (!file) {
    throw new Error("Please select an image");
  }

  const maxBytes = maxSizeKB * 1024;

  let imageBlob = file;

  const isHeic =
    /image\/hei[cf]/i.test(file.type) || /\.(heic|heif)$/i.test(file.name);

  try {
    // 1. Convert HEIC/HEIF to JPEG
    // 1. Convert HEIC/HEIF to JPEG
    if (isHeic) {
      if (typeof window === "undefined") {
        throw new Error("Image conversion requires a browser");
      }

      const heicModule = await import("heic2any");

      const heic2any = heicModule.default || heicModule;

      const converted = await heic2any({
        blob: file,
        toType: "image/jpeg",
        quality: 0.9,
      });

      imageBlob = Array.isArray(converted) ? converted[0] : converted;
    }
    // 2. Load image
    const objectUrl = URL.createObjectURL(imageBlob);

    try {
      const img = new Image();

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () =>
          reject(
            new Error("Unable to decode image. Please try another photo."),
          );

        img.src = objectUrl;
      });

      // 3. Compress to WebP
      let maxDimension = 512;

      while (maxDimension >= 64) {
        const scale = Math.min(
          1,
          maxDimension / Math.max(img.width, img.height),
        );

        const canvas = document.createElement("canvas");

        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));

        const ctx = canvas.getContext("2d");

        if (!ctx) {
          throw new Error("Canvas is not supported");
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
  } catch (error) {
    console.error("Image compression failed:", error);

    throw new Error(error.message || "Image conversion failed");
  }
}

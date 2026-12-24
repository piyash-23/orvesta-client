import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { randomUUID } from "crypto";

import { PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";

import { auth } from "@/lib/auth";
import { r2, R2_BUCKET } from "@/lib/r2";

function getOldImageKey(imageUrl, userId) {
  if (!imageUrl || !process.env.R2_PUBLIC_URL) return null;

  try {
    const publicUrl = new URL(process.env.R2_PUBLIC_URL);
    const oldUrl = new URL(imageUrl);

    // Only delete images belonging to this R2 public domain
    if (oldUrl.origin !== publicUrl.origin) return null;

    const basePath = publicUrl.pathname.replace(/\/$/, "");
    const imagePath = oldUrl.pathname;

    if (!imagePath.startsWith(`${basePath}/`)) return null;

    const key = decodeURIComponent(imagePath.slice(basePath.length + 1));

    // Only delete this user's profile images
    const prefix = `profile-images/${userId}/`;

    if (!key.startsWith(prefix)) return null;

    // Only accept UUID-generated WebP filenames
    const filename = key.slice(prefix.length);

    if (
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webp$/i.test(
        filename,
      )
    ) {
      return null;
    }

    return key;
  } catch {
    return null;
  }
}

export async function POST(request) {
  let uploadedKey = null;
  let profileUpdated = false;

  try {
    // 1. Verify session
    const requestHeaders = await headers();

    const session = await auth.api.getSession({
      headers: requestHeaders,
    });

    if (!session?.user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const user = session.user;
    const oldImageUrl = user.image || "";

    // 2. Get image
    const formData = await request.formData();
    const file = formData.get("photo");

    if (!file || typeof file.arrayBuffer !== "function") {
      return NextResponse.json(
        { success: false, message: "Please select a photo" },
        { status: 400 },
      );
    }

    // 3. Validate image
    if (file.type !== "image/webp") {
      return NextResponse.json(
        { success: false, message: "Only WebP images are allowed" },
        { status: 400 },
      );
    }

    if (file.size === 0 || file.size > 30 * 1024) {
      return NextResponse.json(
        { success: false, message: "Image must be under 30 KB" },
        { status: 400 },
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const isWebP =
      buffer.toString("ascii", 0, 4) === "RIFF" &&
      buffer.toString("ascii", 8, 12) === "WEBP";

    if (!isWebP) {
      return NextResponse.json(
        { success: false, message: "Invalid WebP image" },
        { status: 400 },
      );
    }

    // 4. Generate new key
    const fileKey = `profile-images/${user.id}/${randomUUID()}.webp`;

    uploadedKey = fileKey;

    // 5. Upload new image
    await r2.send(
      new PutObjectCommand({
        Bucket: R2_BUCKET,
        Key: fileKey,
        Body: buffer,
        ContentType: "image/webp",
        ContentLength: buffer.length,
      }),
    );

    // 6. Generate public URL
    const publicUrl = process.env.R2_PUBLIC_URL;

    if (!publicUrl) {
      throw new Error("R2_PUBLIC_URL is missing");
    }

    const imageUrl = `${publicUrl.replace(/\/$/, "")}/${fileKey
      .split("/")
      .map(encodeURIComponent)
      .join("/")}`;

    // 7. Update Better Auth user
    await auth.api.updateUser({
      body: {
        image: imageUrl,
      },
      headers: requestHeaders,
    });

    profileUpdated = true;

    // 8. Delete previous image after successful update
    const oldImageKey = getOldImageKey(oldImageUrl, user.id);

    if (oldImageKey && oldImageKey !== fileKey) {
      try {
        await r2.send(
          new DeleteObjectCommand({
            Bucket: R2_BUCKET,
            Key: oldImageKey,
          }),
        );

        console.log("Old profile image deleted successfully");
      } catch (deleteError) {
        // New profile image is already saved.
        // Do not fail the profile update.
        console.error("Old image deletion failed:", deleteError);
      }
    }

    return NextResponse.json({
      success: true,
      imageUrl,
      message: "Profile image updated successfully",
    });
  } catch (error) {
    console.error("Profile image upload error:", error);

    // Delete new image only if profile update failed
    if (uploadedKey && !profileUpdated) {
      try {
        await r2.send(
          new DeleteObjectCommand({
            Bucket: R2_BUCKET,
            Key: uploadedKey,
          }),
        );
      } catch (cleanupError) {
        console.error("New image cleanup failed:", cleanupError);
      }
    }

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Profile image upload failed",
      },
      { status: 500 },
    );
  }
}

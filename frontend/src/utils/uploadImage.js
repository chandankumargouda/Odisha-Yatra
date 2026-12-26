
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export const uploadImage = async (file) => {
  try {
    // 1. Validate selected file
    if (!file) {
      throw new Error("Please select an image.");
    }

    if (!file.type.startsWith("image/")) {
      throw new Error("Only image files are allowed.");
    }

    // Application upload limit: 5 MB
    if (file.size > 5 * 1024 * 1024) {
      throw new Error("Image size must be less than 5 MB.");
    }

    // 2. Get secure authentication from backend
    const authResponse = await fetch(
      `${API_BASE_URL}/api/imagekit/auth`,
      {
        method: "GET",
        credentials: "include",
      }
    );

    const authData = await authResponse.json();

    if (!authResponse.ok || !authData.success) {
      throw new Error(
        authData.message || "ImageKit authentication failed."
      );
    }

    // 3. Prepare upload data
    const formData = new FormData();

    formData.append("file", file);
    formData.append("fileName", `${Date.now()}-${file.name}`);
    formData.append("publicKey", authData.publicKey);
    formData.append("signature", authData.signature);
    formData.append("expire", authData.expire);
    formData.append("token", authData.token);
    formData.append("folder", "/odisha-yatra/destinations");

    // 4. Upload directly to ImageKit
    const uploadResponse = await fetch(
      "https://upload.imagekit.io/api/v1/files/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    const uploadData = await uploadResponse.json();

    if (!uploadResponse.ok) {
      throw new Error(
        uploadData.message || "Image upload failed."
      );
    }

    // 5. Return uploaded image information
    return {
      url: uploadData.url,
      fileId: uploadData.fileId,
      name: uploadData.name,
    };
  } catch (error) {
    console.error("Image upload error:", error);
    throw error;
  }
};

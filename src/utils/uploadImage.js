const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 10 * 1024 * 1024;

// Uploads an image to Cloudinary and resolves with its public URL
export const uploadImage = (file, onProgress) =>
  new Promise((resolve, reject) => {
    const cloudName = import.meta.env.REACT_APP_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = import.meta.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      reject(new Error("Image upload is not set up. Add the Cloudinary values to .env"));
      return;
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      reject(new Error("Please choose a JPG, PNG or WebP image"));
      return;
    }
    if (file.size > MAX_SIZE) {
      reject(new Error("Image must be smaller than 10 MB"));
      return;
    }

    const body = new FormData();
    body.append("file", file);
    body.append("upload_preset", uploadPreset);

    // XMLHttpRequest is used because fetch has no upload progress
    const request = new XMLHttpRequest();
    request.open(
      "POST",
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`
    );
    request.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    request.onload = () => {
      let response = {};
      try {
        response = JSON.parse(request.responseText);
      } catch {
        // handled below: no secure_url
      }
      if (request.status === 200 && response.secure_url) {
        resolve(response.secure_url);
      } else {
        reject(new Error(response.error?.message || "Image upload failed"));
      }
    };
    request.onerror = () =>
      reject(new Error("Image upload failed. Check your connection"));
    request.send(body);
  });

// Uploads a file straight from the browser to Cloudinary using an
// UNSIGNED upload preset (no backend/API secret needed).
//
// Setup (one time, in your Cloudinary dashboard):
// 1. Settings → Upload → Upload presets → Add upload preset
// 2. Set "Signing Mode" to "Unsigned"
// 3. (Optional) Restrict "Folder" to something like "photography-site"
// 4. Copy the preset name + your Cloud name into your .env file
//
// This keeps using the same Cloudinary account/CDN the site already uses
// for image & video delivery (res.cloudinary.com/<cloud>/...).

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export const isCloudinaryConfigured = Boolean(CLOUD_NAME && UPLOAD_PRESET);

/**
 * Upload a single File to Cloudinary.
 * @param {File} file
 * @param {(percent:number)=>void} [onProgress]
 * @returns {Promise<{publicId:string, url:string, resourceType:'image'|'video', thumb:string}>}
 */
export function uploadToCloudinary(file, onProgress) {
  return new Promise((resolve, reject) => {
    if (!isCloudinaryConfigured) {
      reject(new Error('Cloudinary is not configured. Check your .env file.'));
      return;
    }

    const resourceType = file.type.startsWith('video') ? 'video' : 'image';
    const url = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${resourceType}/upload`;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', UPLOAD_PRESET);

    const xhr = new XMLHttpRequest();
    xhr.open('POST', url);

    xhr.upload.onprogress = (e) => {
      if (onProgress && e.lengthComputable) {
        onProgress(Math.round((e.loaded / e.total) * 100));
      }
    };

    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve({
            publicId: data.public_id,
            url:
              resourceType === 'video'
                ? data.secure_url.replace('/upload/', '/upload/f_mp4,vc_h264,q_auto/').replace(/\.\w+$/, '.mp4')
                : data.secure_url,
            resourceType,
            thumb:
              resourceType === 'video'
                ? `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/so_0,w_600,q_auto,f_jpg/${data.public_id}.jpg`
                : data.secure_url,
          });
        } else {
          reject(new Error(data?.error?.message || 'Cloudinary upload failed'));
        }
      } catch (err) {
        reject(err);
      }
    };

    xhr.onerror = () => reject(new Error('Network error during upload'));
    xhr.send(formData);
  });
}

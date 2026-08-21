const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const folder = process.env.NEXT_PUBLIC_CLOUDINARY_FOLDER || "algocore";

export function isCloudinaryConfigured() {
  return Boolean(cloudName);
}

export function cloudinaryUrl(
  publicId: string,
  options: {
    width?: number;
    height?: number;
    quality?: string | number;
    crop?: string;
  } = {},
) {
  if (!cloudName) return null;

  const { width, height, quality = "auto", crop = "fill" } = options;
  const transforms = [
    "f_auto",
    `q_${quality}`,
    width ? `w_${width}` : null,
    height ? `h_${height}` : null,
    width || height ? `c_${crop}` : null,
  ]
    .filter(Boolean)
    .join(",");

  const id = publicId.startsWith(folder) ? publicId : `${folder}/${publicId}`;
  return `https://res.cloudinary.com/${cloudName}/image/upload/${transforms}/${id}`;
}

export function getImageSrc(
  publicId: string,
  options?: {
    width?: number;
    height?: number;
    quality?: string | number;
    crop?: string;
  },
) {
  return cloudinaryUrl(publicId, options);
}

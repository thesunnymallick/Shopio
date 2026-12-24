import { stockPhoto } from "./stockPhotos";

const CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(v\d+\/.+)$/;

// Gives an <img> the same photo in a few sizes, so the browser downloads only
// the size it needs. Stock photos have ready-made sizes in public/products,
// and Cloudinary makes them (in the best format) from your upload.
export const photoSizes = (url) => {
  const stock = stockPhoto(url);
  if (stock) {
    const file = stock.split("/").pop();
    return {
      src: stock,
      srcSet: [240, 600, 720]
        .map((w) => `/products/${w}/${file} ${w}w`)
        .concat(`${stock} 900w`)
        .join(", "),
    };
  }

  const [, start, photo] = url?.match(CLOUDINARY) || [];
  if (!photo) return { src: url };
  const size = (width) => `${start}f_auto,q_auto,c_limit,w_${width}/${photo}`;
  return {
    src: size(1200),
    srcSet: [240, 600, 720, 1200].map((w) => `${size(w)} ${w}w`).join(", "),
  };
};

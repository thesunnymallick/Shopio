import React from "react";
import ProductImage from "../ProductImage/ProductImage";

// Product photo on the light grey square used everywhere in the shop. The
// normal "sizes" is for a product card.
function Photo({
  product,
  alt = "",
  sizes = "(min-width: 768px) 25vw, 50vw",
  main,
  className = "",
  children,
}) {
  return (
    <div
      className={`relative aspect-square shrink-0 overflow-hidden bg-cloud *:[img]:h-full *:[img]:w-full *:[img]:object-contain *:[img]:mix-blend-multiply *:[img]:transition-transform *:[img]:duration-500 *:[img]:ease-out group-hover:*:[img]:scale-105 ${className}`}
    >
      <ProductImage src={product.uploadImg} alt={alt} sizes={sizes} main={main} />
      {children}
    </div>
  );
}

export default Photo;

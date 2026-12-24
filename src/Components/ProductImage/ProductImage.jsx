import React, { useEffect, useState } from "react";
import { photoSizes } from "../../utils/photoSizes";

const PLACEHOLDER = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#f5f5f5"/><g fill="none" stroke="#8d8d8d" stroke-width="1.5" stroke-linejoin="round"><rect x="86" y="80" width="28" height="28" rx="3"/><path d="M87 104l9-9 6 6 4-4 8 8"/><circle cx="106" cy="88" r="2.5"/></g><text x="100" y="126" font-family="sans-serif" font-size="9" text-anchor="middle" fill="#707072">No photo yet</text></svg>'
)}`;

// Product photo. Lost 2023 photos get a stock photo, anything else that is
// missing or blocked gets the placeholder. "sizes" is how wide the photo is
// shown. Use "main" for the big photo of a page, so it loads first.
function ProductImage({ src, alt, sizes, main }) {
  const photo = photoSizes(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <img
      {...(photo.src && !failed ? { ...photo, sizes } : { src: PLACEHOLDER })}
      alt={alt || ""}
      loading={main ? "eager" : "lazy"}
      fetchpriority={main ? "high" : undefined}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

export default ProductImage;

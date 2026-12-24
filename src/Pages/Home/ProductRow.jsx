import React from "react";
import ProductCard from "../../Components/ui/ProductCard";

// Four products, or four grey boxes while they load
function ProductRow({ products, isLoading }) {
  if (!isLoading && products.length === 0) {
    return <p className="text-mute">No products to show right now.</p>;
  }

  return (
    <div className="stagger grid grid-cols-2 gap-x-2 gap-y-6 md:grid-cols-4">
      {isLoading
        ? [1, 2, 3, 4].map((i) => (
            <div key={i} aria-hidden className="animate-pulse">
              <div className="aspect-square bg-cloud" />
              <div className="mt-3 h-6 w-3/4 bg-cloud" />
              <div className="mt-2 h-[58px] w-1/3 bg-cloud" />
            </div>
          ))
        : products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}

export default ProductRow;

import React from "react";
import useProducts from "../CustomHooks/useProducts";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

// "You might also like": products from the same categories that are in stock
function Similar({ to }) {
  const { products } = useProducts();
  const ids = to.map((p) => p.id);
  const categories = to.map((p) => p.category);
  const others = products.filter((p) => !ids.includes(p.id) && p.inStock > 0);
  const list = [
    ...others.filter((p) => categories.includes(p.category)),
    ...others.filter((p) => !categories.includes(p.category)),
  ].slice(0, 4);

  if (list.length === 0) return null;

  return (
    <Reveal as="section" className="mt-16 md:mt-24">
      <h2 className="mb-6 text-2xl font-medium md:text-[32px]">
        You might also like
      </h2>
      <div className="stagger grid grid-cols-2 gap-x-2 gap-y-6 md:grid-cols-4 md:gap-x-4">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </Reveal>
  );
}

export default Similar;

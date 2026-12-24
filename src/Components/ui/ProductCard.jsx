import React from "react";
import { Link } from "react-router-dom";
import { categoryLabel } from "../../utils/categories";
import { formatPrice } from "../../utils/formatPrice";
import Photo from "./Photo";

function ProductCard({ product }) {
  const { id, name, category, price, inStock } = product;

  return (
    <Link to={`/productDetails/${id}`} className="group block min-w-0">
      <Photo product={product}>
        {inStock <= 0 && (
          <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-[3px] text-xs font-medium">
            Sold out
          </span>
        )}
      </Photo>
      <h3 className="mt-3 line-clamp-2 font-medium group-hover:underline group-hover:underline-offset-3">
        {name}
      </h3>
      <p className="text-sm font-medium text-mute">{categoryLabel(category)}</p>
      <p className="mt-1.5 font-medium">{formatPrice(price)}</p>
    </Link>
  );
}

export default ProductCard;

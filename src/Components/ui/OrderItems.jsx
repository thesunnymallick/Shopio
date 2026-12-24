import React from "react";
import { formatPrice } from "../../utils/formatPrice";
import { cartTotal } from "../../utils/orders";
import Photo from "./Photo";

// Products of a cart or an order, with the total below. "extra" can add
// something under a product, for example a review button.
function OrderItems({ items, extra, total = cartTotal(items) }) {
  const row = "flex justify-between gap-4";

  return (
    <>
      <ul className="m-0 space-y-4 p-0">
        {items.map((item) => (
          <li key={item.id} className="flex gap-4">
            <Photo product={item} sizes="80px" className="size-20" />
            <div className="min-w-0 flex-1">
              <div className={row}>
                <p className="line-clamp-2 font-medium">{item.name}</p>
                <p className="font-medium">
                  {formatPrice(item.price * item.cartQuantity)}
                </p>
              </div>
              <p className="text-sm text-mute">
                {item.cartQuantity > 1
                  ? `${formatPrice(item.price)} × ${item.cartQuantity}`
                  : "Qty 1"}
              </p>
              {extra?.(item)}
            </div>
          </li>
        ))}
      </ul>
      <dl className="m-0 mt-6 space-y-3 border-t border-line pt-5">
        <div className={row}>
          <dt>Subtotal</dt>
          <dd className="m-0">{formatPrice(total)}</dd>
        </div>
        <div className={row}>
          <dt>Shipping</dt>
          <dd className="m-0">Free</dd>
        </div>
        <div className={`${row} border-t border-line pt-4 font-medium`}>
          <dt>Total</dt>
          <dd className="m-0">{formatPrice(total)}</dd>
        </div>
      </dl>
    </>
  );
}

export default OrderItems;

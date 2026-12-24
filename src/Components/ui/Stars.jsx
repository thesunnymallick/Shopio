import React from "react";

const PATH =
  "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z";

export const Star = ({ on, size = 16 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    aria-hidden
    className={on ? "fill-ink" : "fill-edge"}
  >
    <path d={PATH} />
  </svg>
);

function Stars({ value, size }) {
  const rounded = Math.round(value * 10) / 10;

  return (
    <span role="img" aria-label={`${rounded} out of 5 stars`} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} on={n <= Math.round(value)} size={size} />
      ))}
    </span>
  );
}

export default Stars;

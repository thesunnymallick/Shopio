// 84999 -> ₹84,999
export const formatPrice = (price) =>
  `₹${Number(price || 0).toLocaleString("en-IN")}`;

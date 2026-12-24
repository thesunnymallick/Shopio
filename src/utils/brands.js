// Some brands were saved in two ways ("HM" and "H&M")
const SAME = { hm: "H&M", "h&m": "H&M", adidas: "Adidas" };

export const brandName = (brand = "") =>
  SAME[brand.trim().toLowerCase()] || brand.trim();

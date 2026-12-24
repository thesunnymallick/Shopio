// Facts about the shop, used on the contact, terms and privacy pages.
export const SHOP = {
  owner: "Sunny Mallick",
  email: "alfesunnymallick800@gmail.com",
  phone: "+91 62971 79586",
  address: "Chandai, Borjora, Bankura, West Bengal 722208",
  policyDate: "25 December 2026",

  // Fill these in with numbers (for example 7) and the policy pages show them.
  // While they are null, the pages say it without a number.
  deliveryDays: null,
  returnDays: null,
  refundDays: null,
  recordYears: null,
};

export const phoneLink = `tel:${SHOP.phone.replace(/\s/g, "")}`;
export const mailLink = `mailto:${SHOP.email}`;
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  SHOP.address
)}`;

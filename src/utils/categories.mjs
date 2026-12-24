// "value" is the category name saved in the database, "label" is what people see
export const CATEGORIES = [
  { value: "Fashion", label: "Fashion" },
  { value: "Laptops", label: "Laptops" },
  { value: "SmartPhone", label: "Phones" },
  { value: "HeadPhones", label: "Headphones" },
  { value: "Electronics", label: "Electronics" },
];

export const categoryLabel = (value) =>
  CATEGORIES.find((c) => c.value === value)?.label || value;

export const categoryUrl = (value) =>
  `/products?category=${encodeURIComponent(value)}`;

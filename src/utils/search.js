import { categoryLabel } from "./categories";

export const searchUrl = (text) =>
  `/products?q=${encodeURIComponent(text.trim())}`;

const wordsOf = (text) =>
  text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

// "shoes" also finds "shoe"
const single = (word) =>
  word.length > 3 && word.endsWith("s") && !word.endsWith("ss")
    ? word.slice(0, -1)
    : word;

// "t-shirt" can be found with "t", "shirt" and "tshirt"
const allWords = (text) => [
  ...wordsOf(text),
  ...wordsOf(text.replace(/[-&']/g, "")),
];

// Products that have every word you typed, in any order. The last word can be
// half finished. Products with the words in their name come first.
export const searchProducts = (products, text) => {
  const typed = wordsOf(text).map(single);
  if (typed.length === 0) return text.trim() ? [] : products;
  const hasAll = (words) =>
    typed.every((t) => words.some((word) => word.startsWith(t)));

  const inName = [];
  const others = [];
  products.forEach((p) => {
    const name = allWords(p.name);
    if (hasAll(name)) inName.push(p);
    else if (
      hasAll([
        ...name,
        ...allWords(`${p.brand} ${p.category} ${categoryLabel(p.category)}`),
      ])
    )
      others.push(p);
  });
  return [...inName, ...others];
};

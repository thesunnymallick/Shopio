// Short messages on top of the page. Use toast.success("Saved"),
// toast.error("Not saved") or toast.info("Only 2 left") anywhere in the code.
// They are drawn by Components/ui/Toasts.jsx.
const MOST = 3;

let list = [];
let lastId = 0;
const listeners = new Set();

const update = (next) => {
  list = next;
  listeners.forEach((listener) => listener());
};

// "product" shows its photo and a link to the cart
const add = (type) => (text, { product } = {}) => {
  lastId += 1;
  // The same message again replaces the old one, so they don't pile up
  const others = list.filter(
    (t) => t.text !== text || t.product?.id !== product?.id
  );
  update([...others, { id: lastId, type, text, product }].slice(-MOST));
};

export const toast = {
  success: add("success"),
  error: add("error"),
  info: add("info"),
};

export const removeToast = (id) => update(list.filter((t) => t.id !== id));

export const getToasts = () => list;

export const onToasts = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

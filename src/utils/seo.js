import { useEffect } from "react";
import { SITE } from "./site";

// Titles and descriptions for Google. The products pages, the product page and
// the "not found" page call useSeo themselves.
const PAGES = {
  "/": {
    title: "Shop.io | Fashion, laptops, phones and electronics online",
    description:
      "Shop fashion, laptops, phones, headphones and electronics at Shop.io. Free shipping on orders over ₹200, secure card payment and cash on delivery.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Shop.io",
        url: `${SITE}/`,
      },
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Shop.io",
        url: `${SITE}/`,
        logo: `${SITE}/logo512.png`,
      },
    ],
  },
  "/about": {
    title: "About us",
    description:
      "The story of Shop.io, an online shop for fashion, laptops, phones, headphones and electronics that started in 2023.",
  },
  "/contact": {
    title: "Contact us",
    description:
      "Questions about a product or an order? Send Shop.io a message, call us or write an email.",
  },
  "/privacy": {
    title: "Privacy policy",
    description: "What information Shop.io saves about you, why, and who can see it.",
  },
  "/terms": {
    title: "Terms and conditions",
    description:
      "The rules for shopping at Shop.io: orders, prices, payment, shipping, cancelling and returns.",
  },
};

// Personal pages. Google must not show them.
const PRIVATE = {
  login: "Log in",
  register: "Create account",
  resetpassword: "Reset password",
  cart: "Your cart",
  shipping: "Checkout",
  payment: "Payment",
  "order-success": "Thank you for your order",
  "order-history": "My orders",
  "order-details": "Order details",
  "product-review": "Write a review",
  "review-submit": "Thank you for your review",
  admin: "Admin",
};

export const pageSeo = (pathname) => {
  const path = pathname.toLowerCase().replace(/(.)\/+$/, "$1");
  if (PAGES[path]) return { path, ...PAGES[path] };
  const title = PRIVATE[path.split("/")[1]];
  return title ? { title, hidden: true } : null;
};

const put = (selector, make, value, attribute = "content") => {
  let tag = document.head.querySelector(selector);
  if (!value) {
    tag?.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement(make[0]);
    tag.setAttribute(make[1], make[2]);
    document.head.append(tag);
  }
  tag.setAttribute(attribute, value);
};
const meta = (key, name, value) =>
  put(`meta[${key}="${name}"]`, ["meta", key, name], value);

// Fills in the <head> for one page. "path" is the page's one real address, and
// "hidden" keeps the page out of Google.
export function useSeo(page) {
  const data = page && JSON.stringify(page);

  useEffect(() => {
    if (!data) return;
    const { title, description, path, hidden, image, jsonLd } = JSON.parse(data);
    const fullTitle = title.includes("Shop.io") ? title : `${title} | Shop.io`;
    const url = !hidden && path ? SITE + path : null;

    document.title = fullTitle;
    meta("name", "description", description);
    meta("name", "robots", hidden ? "noindex" : null);
    meta("property", "og:title", fullTitle);
    meta("property", "og:description", description);
    meta("property", "og:url", url);
    meta("property", "og:image", image || `${SITE}/share.jpg`);
    put('link[rel="canonical"]', ["link", "rel", "canonical"], url, "href");

    document.getElementById("json-ld")?.remove();
    if (jsonLd) {
      const script = document.createElement("script");
      script.id = "json-ld";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(jsonLd);
      document.head.append(script);
    }
  }, [data]);
}

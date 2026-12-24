import { doc, increment, setDoc } from "firebase/firestore";
import { db } from "../Firebase/config";

// Counts visits for the admin dashboard. There is one document for each day in
// the "visits" collection, with only totals in it and nothing about a person:
//   visitors   people who opened the shop
//   views      pages they opened
//   products   people who opened a product
//   carts      people who added something to the cart
//   checkouts  people who opened the checkout
// One person counts once a day, except in "views".

// "2026-12-25", the day in India
export const dayKey = (date = new Date()) =>
  date.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

const ROBOT = /bot|crawl|spider|slurp|lighthouse|headless|preview/i;
const isPerson = !navigator.webdriver && !ROBOT.test(navigator.userAgent);

let counting = false;

// Your own visits as admin, robots and "npm run start:frontend" don't count
export const setCounting = (allowed) => {
  counting = allowed && isPerson && import.meta.env.PROD;
};

export const count = (...names) => {
  if (!counting) return;
  try {
    const day = dayKey();
    const saved = JSON.parse(localStorage.getItem("visits") || "{}");
    const seen = saved.day === day ? saved.seen : [];
    const fresh = names.filter((name) => name === "views" || !seen.includes(name));
    if (fresh.length === 0) return;

    localStorage.setItem(
      "visits",
      JSON.stringify({ day, seen: [...new Set([...seen, ...fresh])] })
    );
    const add = Object.fromEntries(fresh.map((name) => [name, increment(1)]));
    // A visit that is not counted must never disturb the customer
    setDoc(doc(db, "visits", day), { day, ...add }, { merge: true }).catch(() => {});
  } catch {
    // The browser does not allow saving, so this visit is not counted
  }
};

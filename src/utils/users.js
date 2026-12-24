import { doc, setDoc, Timestamp } from "firebase/firestore";
import { db } from "../Firebase/config";
import { dayKey } from "./visits";

const GOOGLE_PHOTO = /^https:\/\/[a-z0-9-]+\.googleusercontent\.com\//;

// Firebase doesn't let a website list its accounts. So everyone who is logged
// in gets a small document in "users", for the Users page of the admin. It is
// saved once a day in each browser, and when the Google photo changes.
export const saveUser = async (user) => {
  try {
    const photo = GOOGLE_PHOTO.test(user.photoURL) ? user.photoURL : "";
    const mark = `${user.uid} ${dayKey()} ${photo}`;
    if (localStorage.getItem("userSaved") === mark) return;
    await setDoc(
      doc(db, "users", user.uid),
      {
        name: user.displayName || "",
        email: user.email,
        photo,
        CreateAt: Timestamp.fromDate(new Date(user.metadata.creationTime)),
        lastSeen: Timestamp.now(),
      },
      { merge: true }
    );
    localStorage.setItem("userSaved", mark);
  } catch {
    // Not saved now. It tries again when the site opens the next time
  }
};

// Everyone with an account or an order, newest first. Orders also show the
// people who did not come back since this list exists.
export const allUsers = (saved, orders) => {
  const users = new Map(saved.map((u) => [u.id, { ...u, orders: 0, spent: 0 }]));

  // Orders come newest first, so the newest name and phone number win
  orders.forEach((order) => {
    const id = order.userId || order.userEmail;
    if (!id) return;
    if (!users.has(id)) {
      users.set(id, { id, email: order.userEmail || "", orders: 0, spent: 0 });
    }
    const user = users.get(id);
    user.orders += 1;
    user.spent += Number(order.orderAmount || 0);
    user.name = user.name || order.shippingAddress?.name;
    user.phone = user.phone || order.shippingAddress?.phone;
  });

  const joined = (user) => user.CreateAt?.seconds || 0;
  return [...users.values()].sort((a, b) => joined(b) - joined(a));
};

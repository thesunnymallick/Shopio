import React from "react";
import { SHOP } from "../../utils/shopInfo";
import InfoPage from "./InfoPage";

const SHORT = [
  "We only collect what we need to run your account and deliver your orders.",
  "Stripe handles your card. We never see or save the card number.",
  "We do not sell your data.",
];

const SECTIONS = [
  {
    id: "collect",
    title: "What we collect",
    body: [
      [
        "Account: your email address, your name and photo if you log in with Google, when you joined and the last day you visited.",
        "Orders: your name, phone number, shipping and billing address, and what you bought.",
        "Reviews: your name, star rating and review text.",
        "Messages: the name, email and text you send with the contact form.",
        "Visits: how many people open the shop and its pages each day. We count totals only, without your name or address.",
      ],
    ],
  },
  {
    id: "use",
    title: "How we use it",
    body: [
      [
        "To create your account and keep you logged in.",
        "To deliver your orders and show you their status.",
        "To take payment and send you a receipt.",
        "To answer your messages.",
      ],
    ],
  },
  {
    id: "companies",
    title: "Who helps us run the shop",
    body: [
      "These companies handle some data for us, only to provide their service:",
      [
        "Google Firebase: log in, orders, reviews and visit totals.",
        "Stripe: card payments and receipts.",
        "EmailJS: messages from the contact form.",
        "Cloudinary: product photos.",
      ],
    ],
  },
  {
    id: "public",
    title: "What other people can see",
    body: [
      "Your name, rating and review are shown on the product page. Your email, phone and address are never shown to other customers.",
    ],
  },
  {
    id: "device",
    title: "Saved on your device",
    body: [
      "Your browser keeps your cart and your log in, so they are still there when you come back. It also remembers that you visited today, so we count you only once. Clearing your browser data removes them.",
    ],
  },
  {
    id: "keep",
    title: "How long we keep it",
    body: [
      `We keep your account until you ask us to delete it. We keep order records ${
        SHOP.recordYears
          ? `for ${SHOP.recordYears} years`
          : "as long as we need them"
      } for tax and returns.`,
    ],
  },
  {
    id: "choices",
    title: "Your choices",
    body: [
      "You can ask us to show, correct or delete your data. Email us from the address you use for your account. We may need to keep some order records if the law requires it.",
    ],
  },
  {
    id: "children",
    title: "Children",
    body: [
      "Shop.io is for people aged 18 and over. Younger people need a parent or guardian to order for them.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: [
      "If we change this policy, we will update this page and the date at the top.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    body: [
      `Questions or complaints about your data: ${SHOP.owner}, ${SHOP.email}, ${SHOP.phone}.`,
    ],
  },
];

function Privacy() {
  return (
    <InfoPage
      title="Privacy policy"
      short={SHORT}
      sections={SECTIONS}
      other={["Read terms & conditions", "/terms"]}
    />
  );
}

export default Privacy;

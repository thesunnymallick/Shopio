import React from "react";
import { SHOP } from "../../utils/shopInfo";
import InfoPage from "./InfoPage";

const { deliveryDays, returnDays, refundDays } = SHOP;

const SHORT = [
  "Prices are in Indian rupees. You see the full total before you pay.",
  "You can pay by card or in cash on delivery.",
  "Something wrong with an order? Contact us and we will help.",
];

const SECTIONS = [
  {
    id: "about",
    title: "About these terms",
    body: [
      `Shop.io is run by ${SHOP.owner} from ${SHOP.address}. By placing an order, you agree to these terms.`,
    ],
  },
  {
    id: "account",
    title: "Your account",
    body: [
      [
        "Give correct details and keep your password private.",
        "You need to be 18 or over, or have a parent or guardian order for you.",
        "Tell us quickly if you think someone else is using your account.",
      ],
    ],
  },
  {
    id: "products",
    title: "Products and prices",
    body: [
      "We try to show every product correctly, but colours can look different on your screen. If a price or description is clearly wrong, we will tell you before we send the order. You can then cancel for a full refund.",
    ],
  },
  {
    id: "orders",
    title: "Orders",
    body: [
      "Your order is confirmed when you see the order success page. If a product turns out to be sold out, we will cancel it and refund what you paid.",
    ],
  },
  {
    id: "payment",
    title: "Payment",
    body: [
      "Card payments are handled by Stripe. With cash on delivery, you pay the full amount when the order arrives.",
    ],
  },
  {
    id: "shipping",
    title: "Shipping",
    body: [
      `Shipping is free on orders over ₹200. Any other shipping charge is shown before you pay. ${
        deliveryDays
          ? `Most orders arrive within ${deliveryDays} days.`
          : "You can follow your order in My orders."
      }`,
    ],
  },
  {
    id: "returns",
    title: "Cancel, return and refund",
    body: [
      [
        "You can cancel any time before the order is shipped.",
        returnDays
          ? `You can return a product within ${returnDays} days of delivery if it is unused and in its box.`
          : "To return a product, contact us soon after delivery. It must be unused and in its box.",
        "If a product arrives damaged or wrong, we pay for the return.",
        `Refunds go back the way you paid${
          refundDays ? ` within ${refundDays} days` : ""
        }.`,
      ],
    ],
  },
  {
    id: "reviews",
    title: "Reviews",
    body: [
      "Write honest reviews about products you bought. We can remove reviews that are abusive, false or spam.",
    ],
  },
  {
    id: "fair-use",
    title: "Fair use",
    body: [
      "Do not copy the site, break its security, or use it for anything illegal.",
    ],
  },
  {
    id: "responsibility",
    title: "Our responsibility",
    body: [
      "We are responsible for giving you the product you ordered, as described. Nothing in these terms takes away your rights under Indian consumer law.",
    ],
  },
  {
    id: "law",
    title: "Law",
    body: [
      "These terms follow the laws of India. Please contact us first, so we can try to solve the problem together.",
    ],
  },
  {
    id: "complaints",
    title: "Complaints",
    body: [
      `Write to ${SHOP.owner} at ${SHOP.email} or call ${SHOP.phone}. We reply within 48 hours and aim to solve it within one month.`,
    ],
  },
];

function Terms() {
  return (
    <InfoPage
      title="Terms & conditions"
      short={SHORT}
      sections={SECTIONS}
      other={["Read privacy policy", "/privacy"]}
    />
  );
}

export default Terms;

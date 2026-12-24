import React from "react";
import { FiHeadphones, FiLock, FiTruck } from "react-icons/fi";
import { TbCash } from "react-icons/tb";
import Reveal from "../../Components/ui/Reveal";

const ITEMS = [
  [FiTruck, "Free shipping", "On orders over ₹200"],
  [FiLock, "Secure payment", "Cards handled by Stripe"],
  [TbCash, "Cash on delivery", "Pay when it arrives"],
  [FiHeadphones, "Need help?", "Contact us any time"],
];

const Services = () => (
  <Reveal
    as="section"
    id="services"
    aria-label="Why shop here"
    className="stagger mt-8 grid grid-cols-2 gap-6 border-t border-line px-4 py-8 md:mt-0 md:grid-cols-4 md:p-12"
  >
    {ITEMS.map(([Icon, title, text]) => (
      <div key={title}>
        <Icon size={28} strokeWidth={1.5} aria-hidden />
        <h3 className="mt-3 font-medium">{title}</h3>
        <p className="text-sm text-mute">{text}</p>
      </div>
    ))}
  </Reveal>
);

export default Services;

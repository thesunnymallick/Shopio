import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "../../utils/toast";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import Button from "../../Components/ui/Button";
import Field from "../../Components/ui/Field";
import { mailLink, mapLink, phoneLink, SHOP } from "../../utils/shopInfo";

const WAYS = [
  [FiPhone, "Call", SHOP.phone, "Call now", phoneLink],
  [FiMail, "Email", SHOP.email, "Write an email", mailLink],
  [FiMapPin, "Address", SHOP.address, "Open in Google Maps", mapLink],
];

const ANSWERS = [
  [
    "Where is my order?",
    "Open My orders. You can see each step, from placed to delivered.",
  ],
  ["How can I pay?", "By card through Stripe, or in cash when the order arrives."],
  ["Is shipping free?", "Yes, on orders over ₹200."],
];

function Contact() {
  const [busy, setBusy] = useState(false);

  // Sends the message to the shop's email
  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    setBusy(true);
    try {
      await emailjs.sendForm(
        import.meta.env.REACT_APP_MY_EMAILJS_SERVICE_ID,
        "template_4gm4qw9",
        form,
        "PrknSKVZ6AzczCFri"
      );
      toast.success("Your message is sent");
      form.reset();
    } catch {
      toast.error(`Your message was not sent. Try again, or write to ${SHOP.email}`);
    }
    setBusy(false);
  };

  return (
    <main className="tw mx-auto max-w-[1920px] bg-white px-4 pt-8 pb-16 md:px-12 md:pt-16 md:pb-20">
      <h1 className="font-display text-[clamp(112px,17vw,300px)] leading-[.8] uppercase max-md:text-[27vw]">
        Talk to us
      </h1>
      <p className="mt-4 md:mt-6 md:text-2xl">
        Question about an order or a product? Send a message.
      </p>

      <div className="mt-8 grid gap-12 md:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] lg:gap-[8%]">
        <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
          <Field label="Your name" name="user_name" autoComplete="name" required />
          <Field
            label="Email"
            name="user_email"
            type="email"
            autoComplete="email"
            required
          />
          <Field label="Subject" name="subject" className="sm:col-span-2" required />
          <Field
            as="textarea"
            label="Message"
            name="message"
            rows={6}
            placeholder="If it is about an order, add the order number."
            className="sm:col-span-2"
            required
          />
          <Button type="submit" disabled={busy} className="sm:w-52">
            {busy ? "Sending…" : "Send message"}
          </Button>
        </form>

        <ul className="m-0 p-0">
          {WAYS.map(([Icon, title, text, action, url]) => (
            <li key={title} className="flex gap-4 border-t border-line py-5">
              <Icon size={24} strokeWidth={1.5} aria-hidden className="shrink-0" />
              <div className="min-w-0">
                <h2 className="font-medium">{title}</h2>
                <p className="mt-0.5 mb-2 break-words text-charcoal">{text}</p>
                <a
                  href={url}
                  {...(url === mapLink && { target: "_blank", rel: "noreferrer" })}
                  className="text-sm font-medium underline underline-offset-3"
                >
                  {action}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <section className="mt-12 md:mt-20">
        <h2 className="mb-4 text-2xl font-medium md:sr-only">Quick answers</h2>
        <dl className="m-0 grid gap-6 md:grid-cols-3">
          {ANSWERS.map(([question, answer]) => (
            <div key={question} className="border-t border-line pt-5">
              <dt className="font-medium">{question}</dt>
              <dd className="m-0 mt-1 text-mute">{answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}

export default Contact;

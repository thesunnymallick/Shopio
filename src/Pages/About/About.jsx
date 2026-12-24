import React from "react";
import useProducts from "../../Components/CustomHooks/useProducts";
import Button from "../../Components/ui/Button";
import headphones from "../../images/home/category-headphones.webp";
import shoes from "../../images/home/shoes-cutout.webp";
import { CATEGORIES } from "../../utils/categories";
import { SHOP } from "../../utils/shopInfo";
import { SOCIAL } from "../../utils/social";

const STORY = [
  [
    "How it started",
    "I built Shop.io in my final year of studying IT at Bengal Institute of Technology.",
    "I wanted a shop where you can find a product, understand it and order it without getting lost.",
  ],
  [
    "What you can buy",
    "Fashion, laptops, phones, headphones and other electronics, all in one place.",
    "You will find brands you know, such as Adidas, H&M, Zara, Samsung, Apple and Sony. You can filter by category, brand and price to get to the right product faster.",
  ],
  [
    "How ordering works",
    "Add what you like to your cart, enter your address and choose how to pay. Stripe handles card payments, so we never see your card number. You can also pay in cash when the order arrives.",
    "After that, follow each step in My orders: placed, picked, packed, shipped and delivered.",
  ],
  [
    "Honest reviews",
    "Customers can rate a product and write about it after it is delivered. Read what they say before you buy, and share your own experience to help the next person.",
  ],
  [
    "Here to help",
    "Shop.io is a small shop, and your message comes straight to me. If you have a question about a product or a problem with an order, write or call. I will do my best to fix it.",
  ],
];

function About() {
  const { products } = useProducts();
  const numbers = [
    ["2023", "Started"],
    [products.length || "–", "Products"],
    [CATEGORIES.length, "Categories"],
  ];

  return (
    <main className="tw mx-auto max-w-[1920px] bg-white">
      <h1 className="sr-only">About Shop.io</h1>

      <div className="@container bg-[#ffe08a]">
        <div className="relative h-[133cqw] overflow-hidden md:h-[53cqw]">
          <p
            aria-hidden
            className="absolute inset-x-0 top-[5cqw] text-center font-display text-[49cqw] leading-[.78] uppercase md:top-[2.5cqw] md:text-[49.5cqw]"
          >
            Hello
          </p>
          <img
            src={headphones}
            alt="Pink and purple headphones"
            className="absolute top-[26cqw] right-[2cqw] w-[56cqw] md:top-[8.5cqw] md:right-[2cqw] md:w-[32cqw]"
          />
          <img
            src={shoes}
            alt="White sneakers"
            className="absolute bottom-[-2cqw] left-[-18cqw] w-[104cqw] max-w-none md:bottom-[-4cqw] md:left-[17cqw] md:w-[54cqw]"
          />
          <p className="absolute bottom-6 left-12 hidden text-2xl font-medium md:block">
            Fashion and tech, in one simple shop.
          </p>
        </div>
      </div>

      <div className="px-4 pb-16 md:px-12">
        <section className="grid gap-10 py-10 md:py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] lg:gap-[8%]">
          <div>
            <p className="text-[22px] leading-8 font-medium md:text-[32px] md:leading-11">
              Shop.io began in 2023 as a college project with one idea: online
              shopping should be simple. Find what you like, pay safely, and get
              it at your door.
            </p>
            <p className="mt-5 font-medium">{SHOP.owner}</p>
            <p className="text-sm text-mute">Founder, Shop.io</p>
            <div className="mt-8 flex flex-col gap-2 sm:flex-row">
              <Button to="/products">Shop all products</Button>
              <Button to="/contact" variant="outline">
                Contact me
              </Button>
            </div>
          </div>
          <dl className="m-0 grid grid-cols-3 gap-4 self-start max-lg:row-start-2">
            {numbers.map(([number, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-sm text-mute">{label}</dt>
                <dd className="m-0 font-display text-5xl leading-none md:text-[80px]">
                  {number}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {STORY.map(([title, ...texts]) => (
          <section
            key={title}
            className="border-t border-line py-6 md:grid md:grid-cols-[1fr_2fr] md:gap-6 md:py-10"
          >
            <h2 className="text-xl font-medium md:text-2xl">{title}</h2>
            <div className="max-w-[760px] space-y-3 text-charcoal max-md:mt-2 md:text-lg">
              {texts.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </section>
        ))}

        <section className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <h2 className="text-xl font-medium md:text-2xl">Follow my work</h2>
          <div className="flex flex-wrap gap-2">
            {SOCIAL.map(([label, url]) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-edge px-4 py-2 text-sm font-medium hover:border-ink"
              >
                {label}
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default About;

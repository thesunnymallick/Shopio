import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiChevronDown } from "react-icons/fi";
import { SHOP } from "../../utils/shopInfo";

const Bullets = ({ items }) => (
  <ul className="mt-2 space-y-2 pl-5">
    {items.map((item) => (
      <li key={item} className="list-disc text-charcoal marker:text-ink">
        {item}
      </li>
    ))}
  </ul>
);

// Page for policies. "sections" is a list of { id, title, body }. Inside
// "body", a text is a paragraph and a list is a bullet list.
function InfoPage({ title, short, sections, other: [otherText, otherUrl] }) {
  const { hash } = useLocation();

  // Go to the part in the link, for example /terms#shipping
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  const links = sections.map(({ id, title: name }, i) => (
    <li key={id}>
      <Link
        to={`#${id}`}
        className="inline-block py-1.5 text-sm text-mute hover:text-ink"
      >
        {i + 1}. {name}
      </Link>
    </li>
  ));

  return (
    <main className="tw mx-auto max-w-[1920px] bg-white px-4 pt-8 pb-16 md:px-12 md:pt-16 md:pb-24">
      <h1 className="font-display text-[clamp(72px,11.5vw,200px)] leading-[.88] uppercase">
        {title}
      </h1>
      <p className="mt-4 text-sm text-mute">Last updated: {SHOP.policyDate}</p>

      <div className="mt-8 grid gap-6 md:mt-14 lg:grid-cols-[304px_minmax(0,720px)] lg:gap-32">
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <details className="group rounded-lg border border-edge px-4 lg:hidden">
            <summary className="flex h-12 list-none items-center justify-between font-medium [&::-webkit-details-marker]:hidden">
              On this page
              <FiChevronDown
                size={20}
                aria-hidden
                className="transition-transform group-open:rotate-180"
              />
            </summary>
            <ul className="pb-3">{links}</ul>
          </details>
          <div className="hidden lg:block">
            <h2 className="mb-2 font-medium">On this page</h2>
            <ul className="mb-4 border-b border-line pb-4">{links}</ul>
            <Link
              to={otherUrl}
              className="text-sm font-medium underline underline-offset-3"
            >
              {otherText}
            </Link>
          </div>
        </nav>

        <div>
          <section className="mb-6 bg-cloud p-5 md:mb-8 md:p-8">
            <h2 className="font-medium">In short</h2>
            <Bullets items={short} />
          </section>
          {sections.map(({ id, title: name, body }, i) => (
            <section
              key={id}
              id={id}
              className="scroll-mt-16 border-t border-line py-6 md:py-8"
            >
              <h2 className="text-xl font-medium md:text-2xl">
                {i + 1}. {name}
              </h2>
              {body.map((part) =>
                Array.isArray(part) ? (
                  <Bullets key={part[0]} items={part} />
                ) : (
                  <p key={part} className="mt-3 break-words text-charcoal">
                    {part}
                  </p>
                )
              )}
            </section>
          ))}
          <Link
            to={otherUrl}
            className="font-medium underline underline-offset-3 lg:hidden"
          >
            {otherText}
          </Link>
        </div>
      </div>
    </main>
  );
}

export default InfoPage;

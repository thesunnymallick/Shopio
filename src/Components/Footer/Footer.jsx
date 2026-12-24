import React from "react";
import { Link } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import { CATEGORIES, categoryUrl } from "../../utils/categories";
import { mailLink, phoneLink, SHOP } from "../../utils/shopInfo";
import { SOCIAL } from "../../utils/social";

const GROUPS = [
  {
    title: "Shop",
    links: [
      ["All products", "/products"],
      ...CATEGORIES.map((c) => [c.label, categoryUrl(c.value)]),
    ],
  },
  {
    title: "Account",
    links: [
      ["Log in", "/login"],
      ["Create account", "/register"],
      ["My orders", "/order-history"],
      ["Cart", "/cart"],
    ],
  },
  {
    title: "Shop.io",
    links: [
      ["About", "/about"],
      ["Contact us", "/contact"],
      ["Privacy policy", "/privacy"],
      ["Terms & conditions", "/terms"],
      ["Shipping", "/terms#shipping"],
      ["Returns and refunds", "/terms#returns"],
    ],
  },
];

const Links = ({ links }) => (
  <ul>
    {links.map(([label, to]) => (
      <li key={label}>
        <Link
          to={to}
          className="inline-block py-1.5 text-sm text-mute hover:text-ink"
        >
          {label}
        </Link>
      </li>
    ))}
  </ul>
);

function Footer() {
  return (
    <footer className="tw border-t border-line bg-white">
      <div className="mx-auto max-w-[1920px] px-4 pt-2 pb-8 md:px-12 md:pt-12">
        {/* Phones: groups that open and close */}
        <div className="md:hidden">
          {GROUPS.map(({ title, links }) => (
            <details key={title} className="group border-b border-line">
              <summary className="flex h-14 list-none items-center justify-between font-medium [&::-webkit-details-marker]:hidden">
                {title}
                <FiPlus
                  size={20}
                  strokeWidth={1.5}
                  aria-hidden
                  className="transition-transform group-open:rotate-45"
                />
              </summary>
              <div className="pb-4">
                <Links links={links} />
              </div>
            </details>
          ))}
        </div>

        <div className="hidden grid-cols-[1fr_1fr_1fr_auto] gap-6 md:grid xl:grid-cols-4">
          {GROUPS.map(({ title, links }) => (
            <div key={title}>
              <h2 className="mb-2 font-medium">{title}</h2>
              <Links links={links} />
            </div>
          ))}
          <div>
            <h2 className="mb-2 font-medium">Talk to us</h2>
            <a
              href={phoneLink}
              className="inline-block py-1.5 text-sm text-mute hover:text-ink"
            >
              {SHOP.phone}
            </a>
            <a
              href={mailLink}
              className="block py-1.5 text-sm text-mute hover:text-ink"
            >
              {SHOP.email}
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 md:mt-10">
          <p className="text-xs font-medium text-mute">
            © {new Date().getFullYear()} Shop.io
          </p>
          <div className="-mx-2.5 flex">
            {SOCIAL.map(([label, url, Icon]) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="p-2.5 text-mute hover:text-ink"
              >
                <Icon size={20} strokeWidth={1.5} aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

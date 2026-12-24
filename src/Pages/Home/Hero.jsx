import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import Button from "../../Components/ui/Button";
import ProductImage from "../../Components/ProductImage/ProductImage";
import { categoryUrl } from "../../utils/categories";
import { formatPrice } from "../../utils/formatPrice";
import wall from "../../images/home/hero-wall-red.webp";
import wallMobile from "../../images/home/hero-wall-red-mobile.webp";
import girl2600 from "../../images/home/hero-girl-2600.webp";
import girl1600 from "../../images/home/hero-girl-1600.webp";
import girlMobile from "../../images/home/hero-girl-mobile.webp";
import wallAvif from "../../images/home/hero-wall-red.avif";
import wallMobileAvif from "../../images/home/hero-wall-red-mobile.avif";
import girl2600Avif from "../../images/home/hero-girl-2600.avif";
import girl1600Avif from "../../images/home/hero-girl-1600.avif";
import girlMobileAvif from "../../images/home/hero-girl-mobile.avif";

// The red wall lies at the back and the woman at the front. Both pictures have
// the same shape and position, and the big words sit between them. Old browsers
// that can't show AVIF get the bigger WebP files.
const WIDE = { media: "(min-width: 1024px)", sizes: "100vw" };

const Layer = ({ desktop, mobile, desktopAvif, mobileAvif, alt, className = "" }) => (
  <picture>
    <source {...WIDE} type="image/avif" srcSet={desktopAvif} />
    <source {...WIDE} srcSet={desktop} />
    <source type="image/avif" srcSet={mobileAvif} />
    <img
      src={mobile}
      alt={alt}
      fetchpriority="high"
      className={`absolute inset-0 h-full w-full object-cover object-[50%_35%] ${className}`}
    />
  </picture>
);

const WORD =
  "absolute top-[max(68px,11%)] lg:top-[calc(35%_-_7.1cqw)] motion-safe:animate-rise";

function Hero({ product }) {
  return (
    <section className="relative isolate h-svh min-h-[560px] overflow-hidden bg-[#05060c] text-white lg:max-h-[75vw] [&_:focus-visible]:outline-white">
      <Layer
        desktop={wall}
        mobile={wallMobile}
        desktopAvif={wallAvif}
        mobileAvif={wallMobileAvif}
        alt=""
      />

      <h1 className="sr-only">
        Shop.io, online shop for fashion, laptops, phones and electronics
      </h1>
      <p
        aria-hidden
        className="font-display text-[22.5cqw] leading-[.8] uppercase lg:text-[21.5cqw]"
      >
        <span className={`${WORD} left-4 md:left-12 lg:left-[2.6cqw]`}>
          After
        </span>
        <span
          className={`${WORD} right-4 [animation-delay:120ms] md:right-12 lg:right-[2.6cqw]`}
        >
          Dark
        </span>
      </p>

      <Layer
        className="origin-bottom animate-settle"
        desktop={`${girl1600} 1600w, ${girl2600} 2600w`}
        mobile={girlMobile}
        desktopAvif={`${girl1600Avif} 1600w, ${girl2600Avif} 2600w`}
        mobileAvif={girlMobileAvif}
        alt="Woman with long blonde hair in a cap, sunglasses and a black hoodie"
      />

      {/* Dark fades that keep the menu and the text easy to read */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[55%] bg-linear-to-t from-[#05060c] via-[#05060c]/60 to-transparent lg:h-[40%] lg:via-[#05060c]/40"
      />

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 animate-lift px-4 pb-5 [animation-delay:250ms] md:px-12 md:pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="m-0 font-display text-[40px] leading-none uppercase lg:text-[max(40px,3.6cqw)]">
            The black hoodie edit
          </p>
          <p className="mt-2 mb-2 max-w-[36ch] text-balance text-white/80 max-lg:[@media(max-height:640px)]:hidden">
            Dark layers that go with everything you already own.
          </p>
          <Button
            to={categoryUrl("Fashion")}
            variant="white"
            className="mt-3 w-full sm:w-auto"
          >
            Shop fashion
            <FiArrowUpRight aria-hidden size={18} />
          </Button>
        </div>

        {product && (
          <Link
            to={`/productDetails/${product.id}`}
            className="group flex items-center gap-4 rounded-2xl max-lg:[@media(max-height:640px)]:hidden border border-white/20 bg-black/40 p-3 pr-5 backdrop-blur-md transition-colors hover:bg-black/60 sm:w-80"
          >
            <span className="size-16 shrink-0 overflow-hidden rounded-xl [&_img]:size-full [&_img]:object-cover">
              <ProductImage src={product.uploadImg} sizes="64px" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{product.name}</span>
              <span className="block text-sm text-white/70">
                {formatPrice(product.price)}
              </span>
            </span>
            <FiArrowUpRight
              aria-hidden
              size={20}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        )}
      </div>
    </section>
  );
}

export default Hero;

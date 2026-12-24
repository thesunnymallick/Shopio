import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FiMinus, FiPlus } from "react-icons/fi";
import useFetchCollection from "../../Components/CustomHooks/useFetchCollection";
import useProducts from "../../Components/CustomHooks/useProducts";
import Button from "../../Components/ui/Button";
import Loading from "../../Components/ui/Loading";
import Message from "../../Components/ui/Message";
import Photo from "../../Components/ui/Photo";
import Quantity from "../../Components/ui/Quantity";
import Similar from "../../Components/ui/Similar";
import Stars from "../../Components/ui/Stars";
import { categoryLabel, categoryUrl } from "../../utils/categories";
import { formatPrice } from "../../utils/formatPrice";
import { photoSizes } from "../../utils/photoSizes";
import { useSeo } from "../../utils/seo";
import { count } from "../../utils/visits";
import { SITE } from "../../utils/site";

const Part = ({ title, open, children }) => (
  <details open={open} className="group border-b border-line">
    <summary className="flex list-none items-center justify-between py-5 font-medium [&::-webkit-details-marker]:hidden">
      {title}
      <FiPlus size={20} aria-hidden className="group-open:hidden" />
      <FiMinus size={20} aria-hidden className="hidden group-open:block" />
    </summary>
    <div className="pb-6 text-charcoal">{children}</div>
  </details>
);

// What Google needs to show the price, stock and stars in its results
const productSeo = (product, reviews) => {
  const { id, name, brand, category, price, des, inStock, uploadImg } = product;
  const path = `/productDetails/${id}`;
  const photo = photoSizes(uploadImg).src;
  const image = photo && new URL(photo, SITE).href;
  const about = des.replace(/\s+/g, " ").trim();
  const start = `Buy ${name} for ${formatPrice(price)} at Shop.io. `;
  const ratings = reviews.map((r) => Number(r.rating)).filter((n) => n >= 1);
  const crumbs = [
    ["Home", "/"],
    [categoryLabel(category), categoryUrl(category)],
    [name, path],
  ];

  return {
    title: name,
    description:
      start.length + about.length > 155
        ? `${start}${about.slice(0, 154 - start.length).replace(/\s\S*$/, "")}…`
        : start + about,
    path,
    image,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        name,
        image,
        description: about || name,
        sku: id,
        brand: brand ? { "@type": "Brand", name: brand } : undefined,
        offers: {
          "@type": "Offer",
          url: SITE + path,
          price,
          priceCurrency: "INR",
          availability: `https://schema.org/${inStock > 0 ? "InStock" : "OutOfStock"}`,
        },
        aggregateRating: ratings.length
          ? {
              "@type": "AggregateRating",
              ratingValue: (
                ratings.reduce((sum, n) => sum + n, 0) / ratings.length
              ).toFixed(1),
              reviewCount: ratings.length,
            }
          : undefined,
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map(([label, to], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: label,
          item: SITE + to,
        })),
      },
    ],
  };
};

function ProductsDetails() {
  const { id } = useParams();
  const { products, isLoading } = useProducts();
  const { data: reviews } = useFetchCollection("reviews", "productId", id);
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();
  const product = products.find((p) => p.id === id);

  useEffect(() => setQuantity(1), [id]);

  useSeo(
    product
      ? productSeo(product, reviews)
      : { title: isLoading ? "Product" : "Product not found", hidden: !isLoading }
  );

  if (isLoading) return <main className="tw"><Loading /></main>;
  if (!product) {
    return (
      <main className="tw">
        <Message
          title="We can't find this product"
          text="It may be sold out for good, or the link is wrong."
          actions={[["See all products", "/products"]]}
        />
      </main>
    );
  }

  const { name, brand, category, price, des, inStock } = product;
  const average =
    reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / reviews.length;
  const amount = Math.min(quantity, Math.max(1, inStock));
  const stock =
    inStock <= 0
      ? "Sold out"
      : inStock <= 5
      ? `Only ${inStock} left`
      : `In stock, ${inStock} left`;

  return (
    <main className="tw mx-auto max-w-[1920px] bg-white px-4 pb-16 md:px-12">
      <nav aria-label="You are here" className="py-5 text-sm text-mute">
        <Link to="/" className="hover:text-ink">Home</Link>
        {" / "}
        <Link to={categoryUrl(category)} className="hover:text-ink">
          {categoryLabel(category)}
        </Link>
        {" / "}
        <span className="text-ink">{name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] lg:gap-16">
        <Photo
          product={product}
          alt={name}
          sizes="(min-width: 1024px) 60vw, 100vw"
          main
          className="-mx-4 md:mx-0 lg:sticky lg:top-20 lg:max-h-[calc(100svh-104px)] lg:w-full lg:self-start"
        />

        <div>
          <p className="text-mute">{brand}</p>
          <h1 className="mt-1 text-[28px] leading-tight font-medium md:text-[32px]">
            {name}
          </h1>
          {reviews.length > 0 && (
            <a href="#reviews" className="mt-3 flex items-center gap-2 text-sm">
              <Stars value={average} />
              <span className="underline underline-offset-3">
                {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
              </span>
            </a>
          )}
          <p className="mt-5 text-2xl font-medium">{formatPrice(price)}</p>
          <p className="text-sm text-mute">
            {price >= 200 ? "Free shipping on this product" : "Free shipping on orders over ₹200"}
          </p>
          <p
            className={`mt-4 flex items-center gap-2 text-sm font-medium ${
              inStock > 5 ? "text-[#007d48]" : "text-sale"
            }`}
          >
            <span aria-hidden className="size-2 rounded-full bg-current" />
            {stock}
          </p>

          <div className="my-6 flex gap-3">
            {inStock > 0 && (
              <Quantity
                name={name}
                value={amount}
                max={inStock}
                onChange={setQuantity}
              />
            )}
            <Button
              className="flex-1 px-4!"
              disabled={inStock <= 0}
              onClick={() => {
                dispatch({ type: "ADD_TO_CART", payload: product, quantity: amount });
                count("carts");
              }}
            >
              {inStock > 0 ? "Add to cart" : "Sold out"}
            </Button>
          </div>

          <div className="border-t border-line">
            <Part title="Description" open>
              <p className="break-words whitespace-pre-line">
                {des || "No description yet."}
              </p>
            </Part>
            <Part title="Shipping and returns">
              <p>
                Shipping is free on orders over ₹200. You can cancel any time
                before the order is shipped.{" "}
                <Link to="/terms#shipping" className="font-medium text-ink underline underline-offset-3">
                  Read more
                </Link>
              </p>
            </Part>
            <Part title="Product information">
              <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-8 gap-y-2">
                <dt className="text-mute">Brand</dt>
                <dd className="m-0">{brand || "–"}</dd>
                <dt className="text-mute">Category</dt>
                <dd className="m-0">{categoryLabel(category)}</dd>
                <dt className="text-mute">Product number</dt>
                <dd className="m-0 break-all">{id}</dd>
              </dl>
            </Part>
          </div>
        </div>
      </div>

      <section id="reviews" className="mt-16 scroll-mt-20 md:mt-24">
        <h2 className="mb-6 text-2xl font-medium md:text-[32px]">Reviews</h2>
        {reviews.length === 0 ? (
          <p className="text-mute">
            No reviews yet. You can write one from My orders after your order is
            delivered.
          </p>
        ) : (
          <ul className="m-0 grid gap-x-4 gap-y-8 p-0 md:grid-cols-3">
            {reviews.map((r) => (
              <li key={r.id} className="border-t border-line pt-5">
                <Stars value={Number(r.rating || 0)} />
                <p className="mt-3 break-words">{r.review}</p>
                <p className="mt-2 text-sm text-mute">
                  {r.userName}, {r.reviewDate}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Similar to={[product]} />
    </main>
  );
}

export default ProductsDetails;

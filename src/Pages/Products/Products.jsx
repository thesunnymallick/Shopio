import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiChevronDown, FiSliders, FiX } from "react-icons/fi";
import useProducts from "../../Components/CustomHooks/useProducts";
import Button from "../../Components/ui/Button";
import Pages from "../../Components/ui/Pages";
import ProductCard from "../../Components/ui/ProductCard";
import { CATEGORIES, categoryLabel, categoryUrl } from "../../utils/categories";
import { searchProducts } from "../../utils/search";
import { useSeo } from "../../utils/seo";
import Filters from "./Filters";

const PER_PAGE = 12;

const SORTS = {
  Newest: null,
  "Price: low to high": (a, b) => a.price - b.price,
  "Price: high to low": (a, b) => b.price - a.price,
  "Name: A to Z": (a, b) => a.name.localeCompare(b.name),
};

const countBrands = (list) => {
  const counts = {};
  list.forEach(({ brand }) => {
    if (brand) counts[brand] = (counts[brand] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
};

function Products() {
  const { products, isLoading } = useProducts();
  // The header sends the category and the search text in the address
  const [params, setParams] = useSearchParams();
  const category = params.get("category");
  const search = (params.get("q") || "").trim();

  const [chosen, setChosen] = useState([]); // brands
  const [price, setPrice] = useState(null); // null means no limit
  const [sort, setSort] = useState("Newest");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(true); // big screens
  const drawer = useRef(null); // phones and tablets
  const top = useRef(null);

  // A new category or search starts without the old filters
  useEffect(() => {
    setChosen([]);
    setPrice(null);
    setPage(1);
  }, [category, search]);

  const found = searchProducts(products, search);
  const inCategory = found.filter((p) => !category || p.category === category);
  const list = inCategory.filter(
    (p) =>
      (chosen.length === 0 || chosen.includes(p.brand)) &&
      (price === null || p.price <= price)
  );
  if (SORTS[sort]) list.sort(SORTS[sort]);

  const pages = Math.ceil(list.length / PER_PAGE);
  const now = Math.min(page, pages || 1);
  const shown = list.slice((now - 1) * PER_PAGE, now * PER_PAGE);
  const prices = inCategory.map((p) => p.price);
  const title = search
    ? `Results for “${search}”`
    : category
    ? categoryLabel(category)
    : "All products";
  const known = CATEGORIES.some((c) => c.value === category);
  useSeo({
    title: category && !search ? `${title} online` : title,
    description: `Shop ${
      category ? title.toLowerCase() : "fashion, laptops, phones and electronics"
    } at Shop.io. Compare brands and prices, with free shipping on orders over ₹200 and cash on delivery.`,
    path: category ? categoryUrl(category) : "/products",
    hidden: Boolean(search) || (Boolean(category) && !known),
  });
  const countText = `${list.length} ${list.length === 1 ? "product" : "products"}`;

  // Runs a change and goes back to page 1
  const change = (set) => (value) => {
    set(value);
    setPage(1);
  };

  const filters = {
    categories: [
      { value: null, label: "All products", count: found.length },
      ...CATEGORIES.map((c) => ({
        ...c,
        count: found.filter((p) => p.category === c.value).length,
      })),
    ],
    category,
    onCategory: (value) => {
      const next = {};
      if (value) next.category = value;
      if (search) next.q = search;
      setParams(next);
    },
    brands: countBrands(inCategory),
    chosen,
    onBrand: change((name) =>
      setChosen((old) =>
        old.includes(name) ? old.filter((b) => b !== name) : [...old, name]
      )
    ),
    range: prices.length ? [Math.min(...prices), Math.max(...prices)] : [0, 0],
    price,
    onPrice: change(setPrice),
  };

  const clear = () => {
    setChosen([]);
    setPrice(null);
    setPage(1);
    setParams({});
  };

  const pill =
    "h-11 rounded-full border border-edge bg-white px-5 text-sm font-medium hover:border-ink";

  return (
    <main
      ref={top}
      className="tw mx-auto max-w-[1920px] scroll-mt-16 bg-white px-4 pt-6 pb-16 md:px-12 md:pt-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-baseline gap-x-4">
          <h1 className="text-[28px] leading-tight font-medium break-words md:text-[32px]">
            {title}
          </h1>
          <p role="status" className="text-mute">
            {isLoading ? "" : countText}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => drawer.current.showModal()}
            className={`${pill} flex items-center gap-2 lg:hidden`}
          >
            Filter
            <FiSliders size={16} aria-hidden />
          </button>
          <button
            type="button"
            aria-expanded={showFilters}
            onClick={() => setShowFilters(!showFilters)}
            className={`${pill} hidden items-center gap-2 lg:flex`}
          >
            {showFilters ? "Hide filters" : "Show filters"}
            <FiSliders size={16} aria-hidden />
          </button>
          <div className="relative">
            <select
              aria-label="Sort by"
              value={sort}
              onChange={(e) => change(setSort)(e.target.value)}
              className={`${pill} cursor-pointer appearance-none pr-10`}
            >
              {Object.keys(SORTS).map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
            <FiChevronDown
              aria-hidden
              size={16}
              className="pointer-events-none absolute top-3.5 right-4"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-10">
        {showFilters && (
          <aside aria-label="Filters" className="hidden w-56 shrink-0 lg:block">
            <Filters {...filters} />
          </aside>
        )}

        <div className="min-w-0 flex-1">
          {!isLoading && list.length === 0 ? (
            <div className="py-16 text-center">
              <h2 className="text-2xl font-medium">No products match</h2>
              <p className="mt-2 mb-6 text-mute">
                Try another word, or clear the filters.
              </p>
              <Button onClick={clear}>Clear filters</Button>
            </div>
          ) : (
            <div
              className={`cards grid grid-cols-2 gap-x-2 gap-y-8 md:grid-cols-3 md:gap-x-4 ${
                showFilters ? "" : "lg:grid-cols-4"
              }`}
            >
              {isLoading
                ? Array.from({ length: 6 }, (_, i) => (
                    <div key={i} aria-hidden className="animate-pulse">
                      <div className="aspect-square bg-cloud" />
                      <div className="mt-3 h-6 w-3/4 bg-cloud" />
                      <div className="mt-2 h-10 w-1/3 bg-cloud" />
                    </div>
                  ))
                : shown.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}

          <div className="mt-12">
            <Pages
              page={now}
              count={pages}
              onChange={(n) => {
                setPage(n);
                top.current.scrollIntoView();
              }}
            />
          </div>
        </div>
      </div>

      <dialog
        ref={drawer}
        aria-label="Filters"
        className="fixed inset-0 m-0 h-dvh animate-slide-in max-h-none w-full max-w-none bg-white text-ink"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-[60px] shrink-0 items-center justify-between border-b border-line px-4">
            <h2 className="text-xl font-medium">Filter</h2>
            <button
              type="button"
              aria-label="Close filters"
              onClick={() => drawer.current.close()}
              className="-mr-2.5 p-2.5"
            >
              <FiX size={24} strokeWidth={1.5} aria-hidden />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 pt-6">
            <Filters {...filters} />
          </div>
          <div className="flex shrink-0 gap-2 border-t border-line p-4">
            <Button variant="outline" className="px-6!" onClick={clear}>
              Clear
            </Button>
            <Button className="flex-1" onClick={() => drawer.current.close()}>
              Show {countText}
            </Button>
          </div>
        </div>
      </dialog>
    </main>
  );
}

export default Products;

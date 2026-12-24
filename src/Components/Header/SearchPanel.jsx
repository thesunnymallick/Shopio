import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiSearch, FiX } from "react-icons/fi";
import useProducts from "../CustomHooks/useProducts";
import Photo from "../ui/Photo";
import { CATEGORIES, categoryLabel, categoryUrl } from "../../utils/categories";
import { formatPrice } from "../../utils/formatPrice";
import { searchProducts, searchUrl } from "../../utils/search";

const SHOWN = 6;

// Big search that opens over the page and shows products while you type
function SearchPanel({ startText, onClose }) {
  const [text, setText] = useState(startText);
  const { products, isLoading } = useProducts();
  const navigate = useNavigate();
  const dialog = useRef(null);
  const input = useRef(null);

  // Open, and put the cursor in the search box
  useLayoutEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
    input.current.focus();
    input.current.select();
  }, []);

  // Long text goes on to a new line, and the box grows with it
  useLayoutEffect(() => {
    const fit = () => {
      input.current.style.height = "auto";
      input.current.style.height = `${input.current.scrollHeight}px`;
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [text]);

  // Stop the page behind from scrolling
  useEffect(() => {
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
    };
  }, []);

  const typed = text.trim();
  const found = typed ? searchProducts(products, typed) : [];

  const onSubmit = (e) => {
    e.preventDefault();
    if (!typed) return;
    navigate(searchUrl(typed));
    onClose();
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Search"
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
      className="tw m-0 h-dvh animate-panel backdrop:animate-fade max-h-none w-full max-w-none overflow-y-auto border-0 bg-white text-ink backdrop:bg-black/50 md:h-fit md:max-h-dvh"
    >
      <div className="mx-auto max-w-[1000px] px-4 pb-8 md:px-8 md:pt-6 md:pb-12">
        <form
          role="search"
          onSubmit={onSubmit}
          className="sticky top-0 z-10 flex items-center gap-2 border-b-2 border-ink bg-white py-2 md:gap-4 md:py-4"
        >
          <button type="submit" aria-label="Search" className="shrink-0 p-1">
            <FiSearch size={24} strokeWidth={1.5} aria-hidden />
          </button>
          <textarea
            ref={input}
            rows={1}
            maxLength={200}
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            aria-label="Search products"
            placeholder="Search products"
            value={text}
            onChange={(e) => setText(e.target.value.replace(/\n/g, " "))}
            onKeyDown={(e) => {
              // Enter searches. While a keyboard is still building a word
              // (for example in Hindi), Enter only finishes that word.
              if (e.key === "Enter" && !e.nativeEvent.isComposing) onSubmit(e);
            }}
            className="max-h-40 min-w-0 flex-1 resize-none py-2 text-lg leading-7 outline-none placeholder:text-mute md:text-[28px] md:leading-9"
          />
          {text && (
            <button
              type="button"
              onClick={() => {
                setText("");
                input.current.focus();
              }}
              className="shrink-0 px-1 text-sm font-medium text-mute underline underline-offset-3 hover:text-ink"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            aria-label="Close search"
            onClick={onClose}
            className="-mr-2.5 shrink-0 rounded-full p-2.5 hover:bg-cloud"
          >
            <FiX size={24} strokeWidth={1.5} aria-hidden />
          </button>
        </form>

        <p role="status" className="sr-only">
          {typed && !isLoading ? `${found.length} products found` : ""}
        </p>

        {typed && isLoading && <p className="pt-6 text-mute">Searching…</p>}

        {found.length > 0 && (
          <>
            <ul className="grid pt-4 md:grid-cols-2 md:gap-x-6">
              {found.slice(0, SHOWN).map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/productDetails/${p.id}`}
                    onClick={onClose}
                    className="flex items-center gap-4 py-2 hover:bg-cloud"
                  >
                    <Photo product={p} sizes="72px" className="size-[72px]" />
                    <span className="min-w-0 flex-1">
                      <span className="line-clamp-2 font-medium">{p.name}</span>
                      <span className="block text-sm text-mute">
                        {categoryLabel(p.category)}
                        {p.inStock <= 0 && ", sold out"}
                      </span>
                    </span>
                    <span className="pr-2 font-medium">
                      {formatPrice(p.price)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to={searchUrl(typed)}
              onClick={onClose}
              className="mt-4 inline-flex h-12 items-center gap-2.5 rounded-full bg-ink px-8 font-medium text-white hover:bg-charcoal"
            >
              {found.length === 1 ? "See 1 result" : `See all ${found.length} results`}
              <FiArrowRight size={18} aria-hidden />
            </Link>
          </>
        )}

        {typed && !isLoading && found.length === 0 && (
          <div className="pt-6">
            <p className="text-xl font-medium break-words">
              No products for “{typed}”
            </p>
            <p className="mt-1 text-mute">
              Check the spelling, use fewer words, or choose a category.
            </p>
          </div>
        )}

        {(!typed || (!isLoading && found.length === 0)) && (
          <div className="pt-6">
            <h2 className="mb-3 text-sm font-medium text-mute">Categories</h2>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(({ value, label }) => (
                <Link
                  key={value}
                  to={categoryUrl(value)}
                  onClick={onClose}
                  className="rounded-full border border-edge px-5 py-2.5 font-medium hover:border-ink"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}

export default SearchPanel;

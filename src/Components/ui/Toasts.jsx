import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { FiAlertCircle, FiCheck, FiInfo, FiX } from "react-icons/fi";
import { getToasts, onToasts, removeToast } from "../../utils/toast";
import Photo from "./Photo";

const ICONS = {
  success: [FiCheck, "bg-[#1f9d61]"],
  error: [FiAlertCircle, "bg-sale"],
  info: [FiInfo, "bg-white/20"],
};

function Toast({ id, type, text, product }) {
  const [paused, setPaused] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [Icon, color] = ICONS[type];
  const isError = type === "error";

  // Close by itself, but not while someone is reading or using it
  useEffect(() => {
    if (paused || leaving) return undefined;
    const timer = setTimeout(() => setLeaving(true), isError ? 8000 : 4500);
    return () => clearTimeout(timer);
  }, [paused, leaving, isError]);

  // Fade out first, then remove
  useEffect(() => {
    if (!leaving) return undefined;
    const timer = setTimeout(() => removeToast(id), 200);
    return () => clearTimeout(timer);
  }, [leaving, id]);

  const close = () => setLeaving(true);

  return (
    <li
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={`pointer-events-auto rounded-2xl border border-white/15 bg-ink p-3 text-white shadow-[0_12px_40px_#0006] transition duration-200 motion-safe:animate-toast [&_:focus-visible]:outline-white ${
        leaving ? "scale-95 opacity-0" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        {product ? (
          <Photo
            product={product}
            sizes="64px"
            className="size-16 rounded-lg"
          />
        ) : (
          <span
            className={`flex size-9 shrink-0 items-center justify-center rounded-full ${color}`}
          >
            <Icon size={20} aria-hidden />
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p className="font-medium break-words">{text}</p>
          {product && (
            <p className="truncate text-sm text-white/70">{product.name}</p>
          )}
        </div>
        <button
          type="button"
          aria-label="Close message"
          onClick={close}
          className="shrink-0 self-start rounded-full p-2 text-white/70 hover:bg-white/15 hover:text-white"
        >
          <FiX size={18} aria-hidden />
        </button>
      </div>
      {product && (
        <Link
          to="/cart"
          onClick={close}
          className="mt-3 flex h-11 items-center justify-center rounded-full bg-white text-sm font-medium text-ink hover:bg-line"
        >
          View cart
        </Link>
      )}
    </li>
  );
}

// At the top of the screen in the middle
function Toasts() {
  const toasts = useSyncExternalStore(onToasts, getToasts);
  const box = useRef(null);
  const newest = toasts[toasts.length - 1]?.id;

  // As a "popover" the messages also lie above an open dialog. Opening it
  // again moves it to the very top.
  useEffect(() => {
    if (!box.current.showPopover) return; // old browsers
    if (box.current.matches(":popover-open")) box.current.hidePopover();
    box.current.showPopover();
  }, [newest]);

  return (
    <div
      ref={box}
      popover="manual"
      role="region"
      aria-label="Messages"
      className="tw pointer-events-none fixed inset-x-0 top-4 bottom-auto z-50 mx-auto my-0 block h-auto w-[calc(100%-32px)] max-w-[400px] overflow-visible border-0 bg-transparent p-0"
    >
      <ul aria-live="polite" className="flex flex-col gap-2">
        {toasts.map((t) => (
          <Toast key={t.id} {...t} />
        ))}
      </ul>
    </div>
  );
}

export default Toasts;

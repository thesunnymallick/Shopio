import React from "react";
import { Link } from "react-router-dom";
import { FiCheck, FiSearch } from "react-icons/fi";

// Small parts shared by the admin pages

export const PageTitle = ({ title, text, children }) => (
  <div className="mb-6 flex flex-wrap items-center justify-between gap-4 md:mb-8">
    <div>
      <h1 className="text-2xl leading-tight font-medium md:text-[34px]">{title}</h1>
      <p className="mt-1 text-mute">{text}</p>
    </div>
    <div className="flex flex-wrap gap-3 max-md:w-full">{children}</div>
  </div>
);

export const Search = ({ value, onChange, placeholder }) => (
  <label className="flex h-12 items-center gap-2 rounded-full bg-cloud px-4 focus-within:ring-2 focus-within:ring-ink max-md:w-full md:w-72">
    <FiSearch size={20} strokeWidth={1.5} aria-hidden className="shrink-0" />
    <input
      type="search"
      aria-label={placeholder}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="min-w-0 flex-1 outline-none placeholder:text-mute"
    />
  </label>
);

// "options" is a list of { value, label, count }
export const Chips = ({ label, options, value, onChange }) => (
  <div
    role="group"
    aria-label={label}
    className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 py-1 md:mx-0 md:flex-wrap md:px-0"
  >
    {options.map((o) => (
      <button
        key={o.label}
        type="button"
        aria-pressed={o.value === value}
        onClick={() => onChange(o.value)}
        className={`h-10 shrink-0 rounded-full border px-4 text-sm font-medium ${
          o.value === value
            ? "border-ink bg-ink text-white"
            : "border-edge hover:border-ink"
        }`}
      >
        {o.label} {o.count}
      </button>
    ))}
  </div>
);

export const Status = ({ status }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${
      status === "Placed"
        ? "bg-ink text-white"
        : status === "Delivered"
        ? "bg-cloud text-[#007d48]"
        : "bg-cloud"
    }`}
  >
    {status === "Delivered" && <FiCheck size={14} aria-hidden />}
    {status}
  </span>
);

export const Showing = ({ page, perPage, total }) =>
  total > 0 && (
    <p className="text-sm text-mute">
      Showing {(page - 1) * perPage + 1} to {Math.min(page * perPage, total)} of{" "}
      {total}
    </p>
  );

// Title of a part of the dashboard, with a link when you give "to"
export const Heading = ({ title, to, linkText }) => (
  <div className="mb-4 flex items-baseline justify-between gap-4">
    <h2 className="text-2xl font-medium">{title}</h2>
    {to && (
      <Link to={to} className="font-medium underline underline-offset-3">
        {linkText}
      </Link>
    )}
  </div>
);

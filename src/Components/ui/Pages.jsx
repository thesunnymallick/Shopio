import React from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

// 1 … 4 5 6 … 9
const visible = (page, count) =>
  Array.from({ length: count }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === count || Math.abs(n - page) <= 1
  );

function Pages({ page, count, onChange }) {
  if (count <= 1) return null;
  const numbers = visible(page, count);
  const box = "flex size-11 items-center justify-center rounded-full font-medium";
  const arrow = `${box} enabled:hover:bg-cloud disabled:text-edge disabled:cursor-not-allowed`;

  return (
    <nav aria-label="Pages" className="flex items-center justify-center gap-1">
      <button
        type="button"
        aria-label="Previous page"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className={arrow}
      >
        <FiChevronLeft size={20} aria-hidden />
      </button>
      {numbers.map((n, i) => (
        <React.Fragment key={n}>
          {i > 0 && n - numbers[i - 1] > 1 && (
            <span aria-hidden className="px-1 text-mute">
              …
            </span>
          )}
          <button
            type="button"
            aria-label={`Page ${n}`}
            aria-current={n === page ? "page" : undefined}
            onClick={() => onChange(n)}
            className={`${box} ${n === page ? "bg-ink text-white" : "hover:bg-cloud"}`}
          >
            {n}
          </button>
        </React.Fragment>
      ))}
      <button
        type="button"
        aria-label="Next page"
        disabled={page === count}
        onClick={() => onChange(page + 1)}
        className={arrow}
      >
        <FiChevronRight size={20} aria-hidden />
      </button>
    </nav>
  );
}

export default Pages;

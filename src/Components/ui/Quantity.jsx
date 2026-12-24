import React from "react";
import { FiMinus, FiPlus } from "react-icons/fi";

function Quantity({ value, max, onChange, name }) {
  const button =
    "p-3.5 disabled:cursor-not-allowed disabled:text-edge enabled:hover:text-mute";

  return (
    <div
      role="group"
      aria-label={`Quantity of ${name}`}
      className="inline-flex h-12 shrink-0 items-center rounded-full border border-edge"
    >
      <button
        type="button"
        aria-label="One less"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className={button}
      >
        <FiMinus size={18} aria-hidden />
      </button>
      <span aria-live="polite" className="min-w-6 text-center font-medium">
        {value}
      </span>
      <button
        type="button"
        aria-label="One more"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className={button}
      >
        <FiPlus size={18} aria-hidden />
      </button>
    </div>
  );
}

export default Quantity;

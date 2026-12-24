import React from "react";
import { FiCheck } from "react-icons/fi";
import { STATUSES } from "../../utils/orders";

// Placed > Picked > Packed > Shipped > Delivered. A list on phones, a line on
// bigger screens.
function OrderSteps({ status }) {
  const now = STATUSES.indexOf(status);

  return (
    <ol className="m-0 flex list-none flex-col gap-4 p-0 md:flex-row md:gap-0">
      {STATUSES.map((name, i) => {
        const done = i <= now;
        const last = i === STATUSES.length - 1;
        return (
          <li
            key={name}
            aria-current={i === now ? "step" : undefined}
            className={`relative flex items-center gap-3 md:flex-col md:items-start ${
              last ? "" : "md:flex-1"
            }`}
          >
            {!last && (
              <span
                aria-hidden
                className={`absolute top-3 left-6 hidden h-px w-full md:block ${
                  i < now ? "bg-ink" : "bg-edge"
                }`}
              />
            )}
            <span
              className={`relative flex size-6 shrink-0 items-center justify-center rounded-full ${
                done ? "bg-ink text-white" : "border border-edge bg-white"
              }`}
            >
              {done && <FiCheck size={14} aria-hidden />}
            </span>
            <span className={`text-sm ${done ? "font-medium" : "text-mute"}`}>
              {name}
              {done && <span className="sr-only"> (done)</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export default OrderSteps;

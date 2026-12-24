import React, { useId } from "react";
import { FiChevronDown } from "react-icons/fi";

const BOX =
  "block w-full rounded-lg border border-edge bg-white px-4 outline-none focus:border-ink focus:ring-1 focus:ring-ink disabled:bg-cloud";

// Label with an input. as="textarea" or as="select" changes the type.
function Field({ label, hint, as: Tag = "input", className = "", ...props }) {
  const id = useId();
  const shape = {
    input: "h-12",
    select: "h-12 cursor-pointer appearance-none pr-10",
    textarea: "min-h-32 resize-y py-3",
  }[Tag] || "h-12 cursor-pointer appearance-none pr-10";

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <Tag
          id={id}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className={`${BOX} ${shape}`}
          {...props}
        />
        {Tag !== "input" && Tag !== "textarea" && (
          <FiChevronDown
            aria-hidden
            size={20}
            strokeWidth={1.5}
            className="pointer-events-none absolute top-3.5 right-3"
          />
        )}
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-mute">
          {hint}
        </p>
      )}
    </div>
  );
}

export default Field;

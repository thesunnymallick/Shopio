import React from "react";

function Loading({ text = "Loading", className = "min-h-[70svh]" }) {
  return (
    <div
      role="status"
      className={`flex flex-col items-center justify-center gap-4 px-4 text-center ${className}`}
    >
      <span className="size-8 animate-spin rounded-full border-2 border-line border-t-ink" />
      <span className={text === "Loading" ? "sr-only" : "text-mute"}>{text}</span>
    </div>
  );
}

export default Loading;

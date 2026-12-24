import React from "react";
import Button from "./Button";

// Full page message: empty cart, order done, page not found and so on.
// "actions" is a list of [text, address].
function Message({ word, title, text, actions = [] }) {
  return (
    <div className="flex min-h-[70svh] flex-col items-center justify-center px-4 py-16 text-center">
      {word && (
        <p
          aria-hidden
          className="mb-4 font-display text-[clamp(96px,22vw,280px)] leading-[.8] uppercase"
        >
          {word}
        </p>
      )}
      <h1 className="text-[28px] leading-tight font-medium md:text-[32px]">
        {title}
      </h1>
      {text && <p className="mt-3 max-w-[46ch] text-mute">{text}</p>}
      {actions.length > 0 && (
        <div className="mt-8 flex w-full flex-col justify-center gap-2 sm:w-auto sm:flex-row">
          {actions.map(([label, to], i) => (
            <Button key={to} to={to} variant={i ? "outline" : "primary"}>
              {label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}

export default Message;

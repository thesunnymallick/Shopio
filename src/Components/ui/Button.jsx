import React from "react";
import { Link } from "react-router-dom";

const STYLES = {
  primary: "bg-ink text-white hover:bg-charcoal",
  white: "bg-white text-ink hover:bg-cloud",
  soft: "bg-cloud text-ink hover:bg-line",
  outline: "border-[1.5px] border-edge bg-white text-ink hover:border-ink",
  danger: "bg-sale text-white hover:bg-[#a80004]",
};

// Pill button. Give "to" for a link, leave it out for a button.
function Button({ to, variant = "primary", small, className = "", ...props }) {
  const classes = `inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium transition-[color,background-color,border-color,scale] duration-200 active:scale-97 disabled:cursor-not-allowed disabled:opacity-40 ${
    small ? "h-10 px-5 text-sm" : "h-12 px-8"
  } ${STYLES[variant]} ${className}`;

  return to ? (
    <Link to={to} className={classes} {...props} />
  ) : (
    <button type="button" className={classes} {...props} />
  );
}

export default Button;

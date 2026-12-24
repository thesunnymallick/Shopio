import React from "react";
import { Link } from "react-router-dom";

function Logo({ className = "", ...props }) {
  return (
    <Link
      to="/"
      aria-label="Shop.io home"
      className={`inline-block pt-[3px] font-display text-4xl leading-9 uppercase ${className}`}
      {...props}
    >
      Shop.io
    </Link>
  );
}

export default Logo;

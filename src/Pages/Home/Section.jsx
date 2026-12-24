import React from "react";
import { Link } from "react-router-dom";
import Reveal from "../../Components/ui/Reveal";

function Section({ title, to, linkText, children }) {
  return (
    <Reveal as="section" className="px-4 pt-8 md:px-12 md:py-12">
      <div className="mb-4 flex items-center justify-between gap-4 md:mb-6">
        <h2 className="text-2xl leading-tight font-medium md:text-[32px]">
          {title}
        </h2>
        <Link
          to={to}
          className="shrink-0 text-sm font-medium underline underline-offset-3 hover:text-mute md:text-base"
        >
          See all<span className="sr-only md:not-sr-only"> {linkText}</span>
        </Link>
      </div>
      {children}
    </Reveal>
  );
}

export default Section;

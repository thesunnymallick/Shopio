import React, { useLayoutEffect, useRef, useState } from "react";

// Fades its content in when you scroll to it. Content that is already on the
// screen is never hidden. The styles are in tailwind.css; add the class
// "stagger" to a list and its items come in one after the other.
function Reveal({ as: Tag = "div", className = "", ...props }) {
  const box = useRef(null);
  const [state, setState] = useState("");

  useLayoutEffect(() => {
    if (box.current.getBoundingClientRect().top < window.innerHeight) return undefined;
    setState("reveal-wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("reveal-go");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return <Tag ref={box} className={`${className} ${state}`} {...props} />;
}

export default Reveal;

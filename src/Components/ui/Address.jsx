import React from "react";

function Address({ address }) {
  if (!address) return <p className="text-mute">No address saved</p>;
  const { name, line1, line2, city, state, pin_code: pin, country, phone } = address;

  return (
    <address className="break-words text-charcoal not-italic">
      {[
        name,
        line1,
        line2,
        [city, [state, pin].filter(Boolean).join(" ")].filter(Boolean).join(", "),
        country === "IN" ? "India" : country,
        phone,
      ]
        .filter(Boolean)
        .map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
    </address>
  );
}

export default Address;

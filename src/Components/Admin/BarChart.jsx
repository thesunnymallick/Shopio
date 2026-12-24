import React from "react";

// Round number at or above the highest bar: 42,000 gives 50,000
const roundTop = (value) => {
  const size = 10 ** Math.floor(Math.log10(Math.max(value, 10)));
  return [1, 2, 4, 5, 10].find((n) => n * size >= value) * size;
};

// "bars" is a list of { name, short, total, more }. "short" is the text below
// the bar, and "more" is an extra line in the box you see when you point at it.
function BarChart({ bars, format, formatAxis = format }) {
  const top = roundTop(Math.max(...bars.map((b) => b.total)));
  // When every bar has a text, phones only have room for half of them
  const crowded = bars.every((b) => b.short);

  return (
    <div className="flex gap-3 text-xs text-mute">
      <div aria-hidden className="relative h-[230px] w-11 shrink-0">
        {[1, 0.5, 0].map((part) => (
          <span
            key={part}
            className="absolute -translate-y-1/2"
            style={{ top: `${(1 - part) * 100}%` }}
          >
            {formatAxis(top * part)}
          </span>
        ))}
      </div>
      <div className="relative min-w-0 flex-1">
        <div aria-hidden className="absolute inset-x-0 top-0 h-[230px] border-y border-line">
          <div className="absolute inset-x-0 top-1/2 border-t border-line" />
        </div>
        <ul className="relative m-0 flex p-0">
          {bars.map(({ name, short, total, more }, i) => (
            <li
              key={name}
              tabIndex={0}
              aria-label={`${name}: ${format(total)}${more ? `, ${more}` : ""}`}
              className="group relative min-w-0 flex-1 text-center outline-none"
            >
              <div className="flex h-[230px] items-end justify-center px-px">
                <div
                  className="w-full max-w-6 rounded-t bg-ink group-hover:bg-mute group-focus:bg-mute"
                  style={{ height: `${(total / top) * 100}%` }}
                />
              </div>
              <span
                className={`mt-2 flex h-[18px] justify-center whitespace-nowrap ${
                  crowded && i % 2 === 0 ? "max-md:invisible" : ""
                }`}
              >
                {short}
              </span>
              <span
                aria-hidden
                className={`pointer-events-none absolute top-1 z-10 hidden rounded bg-white px-3 py-2 text-left text-sm whitespace-nowrap text-ink shadow-[0_2px_12px_#0003] group-hover:block group-focus:block ${
                  i < bars.length / 2 ? "left-0" : "right-0"
                }`}
              >
                <b className="block font-medium">{format(total)}</b>
                {more && <span className="block text-xs">{more}</span>}
                <span className="text-xs text-mute">{name}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default BarChart;

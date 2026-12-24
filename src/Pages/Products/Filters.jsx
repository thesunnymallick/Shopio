import React from "react";
import { formatPrice } from "../../utils/formatPrice";

const Group = ({ title, children }) => (
  <fieldset className="border-b border-line py-6 first:pt-0">
    <legend className="float-left mb-3 w-full font-medium">{title}</legend>
    <div className="clear-both">{children}</div>
  </fieldset>
);

// "categories" is a list of { value, label, count }, "brands" of { name, count }
function Filters({
  categories,
  category,
  onCategory,
  brands,
  chosen,
  onBrand,
  range: [min, max],
  price,
  onPrice,
}) {
  return (
    <>
      <Group title="Category">
        <ul className="m-0 p-0">
          {categories.map(({ value, label, count }) => (
            <li key={label}>
              <button
                type="button"
                aria-pressed={category === value}
                onClick={() => onCategory(value)}
                className={`flex w-full justify-between py-1.5 text-left hover:text-mute ${
                  category === value ? "font-medium" : ""
                }`}
              >
                {label}
                <span className="text-sm text-mute">{count}</span>
              </button>
            </li>
          ))}
        </ul>
      </Group>

      {brands.length > 1 && (
        <Group title="Brand">
          {brands.map(({ name, count }) => (
            <label
              key={name}
              className="flex cursor-pointer items-center gap-3 py-1.5 hover:text-mute"
            >
              <input
                type="checkbox"
                checked={chosen.includes(name)}
                onChange={() => onBrand(name)}
                className="size-5 cursor-pointer accent-ink"
              />
              <span className="flex-1">{name}</span>
              <span className="text-sm text-mute">{count}</span>
            </label>
          ))}
        </Group>
      )}

      {max > min && (
        <Group title="Price">
          <input
            type="range"
            aria-label="Highest price"
            aria-valuetext={`Up to ${formatPrice(price ?? max)}`}
            min={min}
            max={max}
            value={price ?? max}
            onChange={(e) => {
              const value = Number(e.target.value);
              onPrice(value >= max ? null : value);
            }}
            className="w-full cursor-pointer accent-ink"
          />
          <p className="flex justify-between text-sm text-mute">
            <span>{formatPrice(min)}</span>
            <span className="font-medium text-ink">
              Up to {formatPrice(price ?? max)}
            </span>
          </p>
        </Group>
      )}
    </>
  );
}

export default Filters;

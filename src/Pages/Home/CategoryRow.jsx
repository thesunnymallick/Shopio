import React from "react";
import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";
import { CATEGORIES, categoryUrl } from "../../utils/categories";
import fashion from "../../images/home/category-fashion.webp";
import laptops from "../../images/home/category-laptops.webp";
import phones from "../../images/home/category-phones.webp";
import headphones from "../../images/home/category-headphones.webp";
import electronics from "../../images/home/category-electronics.webp";

// Sizes are pixels from the design, as [tile width, colour block height, how far
// the photo rises above it, photo width, photo from right, photo from bottom]
const TILES = {
  Fashion: {
    img: fashion,
    color: "#cfdcf5",
    mobile: [358, 220, 30, 197, 80, 0],
    desktop: [256, 320, 44, 285, -14, 0],
  },
  Laptops: {
    img: laptops,
    color: "#ffd9b5",
    mobile: [173, 170, 22, 184, -24, 20],
    desktop: [256, 320, 44, 290, -44, 48],
  },
  SmartPhone: {
    img: phones,
    color: "#ffe08a",
    mobile: [173, 170, 22, 182, 0, 0],
    desktop: [256, 320, 44, 342, 0, 0],
  },
  HeadPhones: {
    img: headphones,
    color: "#d6d1ff",
    mobile: [173, 170, 22, 133, 20, 22],
    desktop: [256, 320, 44, 243, 7, 48],
  },
  Electronics: {
    img: electronics,
    color: "#c3e8dc",
    mobile: [173, 170, 22, 150, 6, 24],
    desktop: [256, 320, 44, 244, 4, 56],
  },
};

// Turns those pixels into sizes that grow and shrink with the tile
const vars = (name, [width, block, up, photo, right, bottom]) => {
  const size = (px) => `${(px / width) * 100}cqw`;
  return {
    [`--${name}-h`]: size(block + up),
    [`--${name}-up`]: size(up),
    [`--${name}-w`]: size(photo),
    [`--${name}-r`]: size(right),
    [`--${name}-b`]: size(bottom),
  };
};

function CategoryRow({ counts }) {
  return (
    <div className="stagger grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-5 md:gap-x-4">
      {CATEGORIES.map(({ value, label }) => {
        const { img, color, mobile, desktop } = TILES[value];
        return (
          <Link
            key={value}
            to={categoryUrl(value)}
            style={{ ...vars("m", mobile), ...vars("d", desktop) }}
            className="group @container block first:col-span-2 md:first:col-span-1"
          >
            <div className="relative h-(--m-h) overflow-hidden md:h-(--d-h)">
              <div
                style={{ background: color }}
                className="absolute inset-x-0 top-(--m-up) bottom-0 md:top-(--d-up)"
              />
              <img
                src={img}
                alt=""
                loading="lazy"
                className="absolute right-(--m-r) bottom-(--m-b) w-(--m-w) max-w-none origin-bottom transition-transform duration-500 ease-out group-hover:scale-105 md:right-(--d-r) md:bottom-(--d-b) md:w-(--d-w)"
              />
            </div>
            <div className="mt-3.5 flex items-center justify-between">
              <div>
                <h3 className="font-medium group-hover:underline group-hover:underline-offset-3 lg:text-xl lg:leading-7">
                  {label}
                </h3>
                <p className="text-sm text-mute">
                  {counts[value] ? `${counts[value]} products` : "\u00a0"}
                </p>
              </div>
              <span className="hidden rounded-full bg-cloud p-3 group-hover:bg-line @min-[200px]:block">
                <FiChevronRight size={20} strokeWidth={1.5} aria-hidden />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export default CategoryRow;

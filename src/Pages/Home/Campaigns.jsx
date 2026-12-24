import React from "react";
import Button from "../../Components/ui/Button";
import Reveal from "../../Components/ui/Reveal";
import { categoryUrl } from "../../utils/categories";
import { formatPrice } from "../../utils/formatPrice";
import shoes from "../../images/home/shoes.webp";
import shoesCutout from "../../images/home/shoes-cutout.webp";
import listen from "../../images/home/listen.webp";
import listenCutout from "../../images/home/listen-cutout.webp";

// Photo, big word, then the cut-out of the same photo in front of the word
function Campaign({ photo, cutout, position, word, title, text, to, cta, className }) {
  const layer = `absolute inset-0 h-full w-full object-cover ${position}`;

  return (
    <section
      className={`@container relative aspect-[390/480] overflow-hidden md:aspect-[668/640] ${className}`}
    >
      <img src={photo} alt="" loading="lazy" className={layer} />
      {word}
      <img src={cutout} alt="" loading="lazy" className={layer} />
      <div className="absolute inset-x-4 bottom-6 flex flex-wrap items-end justify-between gap-4 md:inset-x-8 md:bottom-8">
        <div className="sr-only xl:not-sr-only">
          <h2 className="text-2xl leading-tight font-medium">{title}</h2>
          <p>{text}</p>
        </div>
        <Button to={to} variant="white">
          {cta}
        </Button>
      </div>
    </section>
  );
}

const from = (price) => (price ? ` from ${formatPrice(price)}` : "");
const WORD = "absolute font-display leading-[.8] uppercase";

function Campaigns({ shoesFrom, headphonesFrom }) {
  return (
    <Reveal className="stagger mt-8 grid gap-2 md:mt-0 md:grid-cols-2 md:px-12 md:pb-12">
      <Campaign
        className="hidden md:block"
        photo={shoes}
        cutout={shoesCutout}
        position="object-[66%_50%]"
        word={
          <div
            aria-hidden
            className={`${WORD} top-[5.4cqw] left-[4.2cqw] text-[55cqw]`}
          >
            Move
          </div>
        }
        title="Shoes that keep up"
        text={`Running shoes${from(shoesFrom)}`}
        to="/products?q=shoe"
        cta="Shop shoes"
      />
      <Campaign
        photo={listen}
        cutout={listenCutout}
        position="object-[25%_50%] md:object-[8%_50%]"
        word={
          <div
            aria-hidden
            className={`${WORD} top-[5cqw] left-[3.1cqw] text-white text-[34.4cqw] md:left-[4.2cqw] md:text-[32cqw]`}
          >
            Turn
            <br />
            it
            <br />
            up
          </div>
        }
        title="Hear every beat"
        text={`Headphones${from(headphonesFrom)}`}
        to={categoryUrl("HeadPhones")}
        cta="Shop headphones"
      />
    </Reveal>
  );
}

export default Campaigns;

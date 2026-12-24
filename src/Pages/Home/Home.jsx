import React from "react";
import useProducts from "../../Components/CustomHooks/useProducts";
import { categoryUrl } from "../../utils/categories";
import Campaigns from "./Campaigns";
import CategoryRow from "./CategoryRow";
import Hero from "./Hero";
import ProductRow from "./ProductRow";
import Section from "./Section";
import Services from "./Services";

const lowestPrice = (list) =>
  list.length ? Math.min(...list.map((p) => p.price)) : null;

const named = (list, words) => list.filter((p) => words.test(p.name));

function Home() {
  const { products, isLoading } = useProducts();
  const inStock = products.filter((p) => p.inStock > 0);
  const fashion = inStock.filter((p) => p.category === "Fashion");
  const tech = inStock.filter((p) =>
    ["Electronics", "HeadPhones"].includes(p.category)
  );
  const headphones = inStock.filter((p) => p.category === "HeadPhones");

  const counts = {};
  products.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });

  return (
    <main className="tw @container mx-auto max-w-[1920px] bg-white">
      <Hero product={named(fashion, /black hoodie/i)[0]} />
      <Section title="Shop by category" to="/products" linkText="products">
        <CategoryRow counts={counts} />
      </Section>
      <Section
        title="New in fashion"
        to={categoryUrl("Fashion")}
        linkText="fashion"
      >
        <ProductRow products={fashion.slice(0, 4)} isLoading={isLoading} />
      </Section>
      <Campaigns
        shoesFrom={lowestPrice(named(fashion, /shoe/i))}
        headphonesFrom={lowestPrice(headphones)}
      />
      <Section
        title="Popular tech"
        to={categoryUrl("Electronics")}
        linkText="electronics"
      >
        <ProductRow products={tech.slice(0, 4)} isLoading={isLoading} />
      </Section>
      <Services />
    </main>
  );
}

export default Home;

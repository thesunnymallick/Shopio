import React from "react";
import { Link } from "react-router-dom";
import useFetchCollection from "../CustomHooks/useFetchCollection";
import useProducts from "../CustomHooks/useProducts";
import Button from "../ui/Button";
import Loading from "../ui/Loading";
import { formatPrice } from "../../utils/formatPrice";
import { orderNumber, orderTime, STATUSES } from "../../utils/orders";
import BarChart from "./BarChart";
import { Heading, PageTitle, Status } from "./parts";
import Visitors from "./Visitors";

const LOW_STOCK = 3;
const WEEK = 7 * 24 * 60 * 60 * 1000;

const earned = (orders) =>
  orders.reduce((sum, o) => sum + Number(o.orderAmount || 0), 0);

const monthKey = (date) => `${date.getFullYear()}-${date.getMonth()}`;

// The last 12 months with their earnings, this month at the end
const byMonth = (orders) => {
  const totals = {};
  orders.forEach((order) => {
    const date = orderTime(order);
    if (!date) return;
    const key = monthKey(date);
    totals[key] = (totals[key] || 0) + Number(order.orderAmount || 0);
  });
  const now = new Date();
  return Array.from({ length: 12 }, (_, i) => {
    const date = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1);
    return {
      short: date.toLocaleString("en-IN", { month: "short" }),
      name: date.toLocaleString("en-IN", { month: "long", year: "numeric" }),
      total: totals[monthKey(date)] || 0,
    };
  });
};

const shortPrice = (value) =>
  `₹${value.toLocaleString("en-IN", {
    notation: "compact",
    maximumFractionDigits: 1,
  })}`;

function Dashboard({ orders, isLoading }) {
  const { products, isLoading: productsLoading } = useProducts();
  const { data: reviews, isLoading: reviewsLoading } =
    useFetchCollection("reviews");

  if (isLoading || productsLoading || reviewsLoading) return <Loading />;

  const months = byMonth(orders);
  const statuses = STATUSES.map((name) => ({
    name,
    count: orders.filter((o) => o.orderStatus === name).length,
  }));
  const most = Math.max(1, ...statuses.map((s) => s.count));
  const lowStock = products
    .filter((p) => p.inStock <= LOW_STOCK)
    .sort((a, b) => a.inStock - b.inStock);
  const newReviews = reviews.filter(
    (r) => r.CreateAt && r.CreateAt.seconds * 1000 > Date.now() - WEEK
  ).length;
  const thisMonth = new Date().toLocaleString("en-IN", { month: "long" });

  const tiles = [
    ["Orders", orders.length, `${statuses[0].count} new to prepare`],
    [
      "Products",
      products.length,
      `${products.filter((p) => p.inStock <= 0).length} sold out`,
    ],
    ["Reviews", reviews.length, `${newReviews} new this week`],
  ];

  return (
    <>
      <PageTitle title="Dashboard" text="How your store is doing">
        <Button to="/admin/addproduct/ADD">Add product</Button>
      </PageTitle>

      <dl className="m-0 grid grid-cols-3 gap-2 md:gap-4 xl:grid-cols-[1.55fr_1fr_1fr_1fr]">
        <div className="col-span-3 flex flex-col bg-ink p-4 text-white md:p-6 xl:col-span-1">
          <dt className="font-medium">Earnings</dt>
          <dd className="m-0 my-1 font-display text-6xl leading-none md:text-7xl">
            {formatPrice(earned(orders))}
          </dd>
          <dd className="m-0 text-sm text-edge">
            {formatPrice(months[11].total)} in {thisMonth}
          </dd>
        </div>
        {tiles.map(([label, number, text]) => (
          <div key={label} className="flex flex-col bg-cloud p-4 md:p-6">
            <dt className="font-medium max-sm:text-sm">{label}</dt>
            <dd className="m-0 my-1 font-display text-5xl leading-none md:text-7xl">
              {number}
            </dd>
            <dd className="m-0 text-sm text-mute">{text}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 empty:hidden">
        <Visitors orders={orders} />
      </div>

      <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-12 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section>
          <Heading title="Earnings by month" />
          <BarChart bars={months} format={formatPrice} formatAxis={shortPrice} />
        </section>

        <section>
          <Heading title="Orders by status" />
          <ul className="m-0 space-y-5 p-0">
            {statuses.map(({ name, count }) => (
              <li key={name} className="flex items-center">
                <span className="w-22">{name}</span>
                <span className="flex flex-1 items-center gap-2.5 font-medium">
                  <span
                    aria-hidden
                    className="h-4 rounded-r bg-ink"
                    style={{ width: `${(count / most) * 85}%` }}
                  />
                  {count}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <Heading title="Latest orders" to="/admin/vieworder" linkText="See all orders" />
          {orders.length === 0 && <p className="text-mute">No orders yet.</p>}
          <ul className="m-0 p-0">
            {orders.slice(0, 5).map((order) => (
              <li key={order.id} className="border-b border-line">
                <Link
                  to={`/admin/order-details/${order.id}`}
                  className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-3.5 hover:bg-cloud md:grid-cols-[100px_1fr_130px_110px]"
                >
                  <span className="font-medium">{orderNumber(order.id)}</span>
                  <span className="truncate max-md:row-start-2">
                    {order.shippingAddress?.name || order.userEmail}
                  </span>
                  <span className="max-md:row-start-2 max-md:text-right">
                    <Status status={order.orderStatus} />
                  </span>
                  <span className="text-right font-medium max-md:col-start-2 max-md:row-start-1">
                    {formatPrice(order.orderAmount)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <Heading title="Low stock" to="/admin/allproduct?show=low" linkText="See all" />
          {lowStock.length === 0 && (
            <p className="text-mute">Every product has enough stock.</p>
          )}
          <ul className="m-0 p-0">
            {lowStock.slice(0, 5).map((p) => (
              <li key={p.id} className="border-t border-line">
                <Link
                  to={`/admin/addproduct/${p.id}`}
                  className="flex items-center justify-between gap-4 py-3.5 hover:bg-cloud"
                >
                  <span className="truncate">{p.name}</span>
                  <span
                    className={`shrink-0 text-sm font-medium ${
                      p.inStock > 0 ? "" : "text-sale"
                    }`}
                  >
                    {p.inStock > 0 ? `${p.inStock} left` : "Sold out"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

export default Dashboard;

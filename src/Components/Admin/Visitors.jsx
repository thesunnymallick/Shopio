import React, { useEffect, useState } from "react";
import { collection, limit, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../../Firebase/config";
import { orderTime } from "../../utils/orders";
import { dayKey } from "../../utils/visits";
import BarChart from "./BarChart";
import { Heading } from "./parts";

const DAYS = 30;
const DAY = 24 * 60 * 60 * 1000;

const number = (value) => value.toLocaleString("en-IN");
const words = (value, one, many) => `${number(value)} ${value === 1 ? one : many}`;
const sum = (days, name) => days.reduce((total, d) => total + (d[name] || 0), 0);

// Live totals of the last 30 days, by day. "failed" is true when the database
// rules don't allow it.
function useVisits() {
  const [state, setState] = useState({ days: {}, isLoading: true });

  useEffect(
    () =>
      onSnapshot(
        query(collection(db, "visits"), orderBy("day", "desc"), limit(DAYS)),
        (snapshot) =>
          setState({
            days: Object.fromEntries(snapshot.docs.map((d) => [d.id, d.data()])),
          }),
        () => setState({ days: {}, failed: true })
      ),
    []
  );

  return state;
}

function Visitors({ orders }) {
  const { days: saved, isLoading, failed } = useVisits();

  if (isLoading) return null;
  if (failed) {
    return (
      <section>
        <Heading title="Visitors" />
        <p className="bg-cloud p-6">
          The database does not allow the visit counter yet. Copy the new
          firestore.rules file to Firebase, Firestore Database, Rules, and press
          Publish. Then refresh this page.
        </p>
      </section>
    );
  }

  // Every day of the last 30, also the days without visitors. Today is last.
  const days = Array.from({ length: DAYS }, (_, i) => {
    const date = new Date(Date.now() - (DAYS - 1 - i) * DAY);
    const key = dayKey(date);
    const text = (options) =>
      date.toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", ...options });
    return {
      ...saved[key],
      key,
      name: text({ weekday: "long", day: "numeric", month: "long" }),
      short: (DAYS - 1 - i) % 7 === 0 ? text({ day: "numeric", month: "short" }) : "",
    };
  });
  const ordered = orders.filter((order) => {
    const time = orderTime(order);
    return time && dayKey(time) >= days[0].key;
  }).length;

  const tiles = [
    ["Today", days.slice(-1)],
    ["Yesterday", days.slice(-2, -1)],
    ["Last 7 days", days.slice(-7)],
    ["Last 30 days", days],
  ];
  const steps = [
    ["Visited the shop", sum(days, "visitors")],
    ["Opened a product", sum(days, "products")],
    ["Added to cart", sum(days, "carts")],
    ["Opened checkout", sum(days, "checkouts")],
    ["Orders placed", ordered],
  ];
  const most = Math.max(1, ...steps.map(([, value]) => value));

  return (
    <section>
      <Heading title="Visitors" />
      <p className="-mt-3 mb-5 text-sm text-mute">
        One person counts once a day. Your own visits as admin are not counted.
      </p>
      <dl className="m-0 grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-4">
        {tiles.map(([label, list]) => (
          <div key={label} className="flex flex-col bg-cloud p-4 md:p-6">
            <dt className="font-medium max-sm:text-sm">{label}</dt>
            <dd className="m-0 my-1 font-display text-5xl leading-none">
              {number(sum(list, "visitors"))}
            </dd>
            <dd className="m-0 text-sm text-mute">
              {words(sum(list, "views"), "page opened", "pages opened")}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-10 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <h3 className="mb-6 font-medium">Visitors by day</h3>
          <BarChart
            bars={days.map((d) => ({
              name: d.name,
              short: d.short,
              total: d.visitors || 0,
              more: words(d.views || 0, "page opened", "pages opened"),
            }))}
            format={(value) => words(value, "visitor", "visitors")}
            formatAxis={number}
          />
          <details className="mt-4 text-sm">
            <summary className="w-fit font-medium underline underline-offset-3">
              See every day in a table
            </summary>
            <table className="mt-3 w-full border-collapse text-left tabular-nums">
              <thead>
                <tr className="border-b border-line text-mute">
                  <th className="py-2 font-medium">Day</th>
                  <th className="py-2 text-right font-medium">Visitors</th>
                  <th className="py-2 text-right font-medium">Pages opened</th>
                </tr>
              </thead>
              <tbody>
                {[...days].reverse().map((d) => (
                  <tr key={d.key} className="border-b border-line">
                    <td className="py-2">{d.name}</td>
                    <td className="py-2 text-right">{number(d.visitors || 0)}</td>
                    <td className="py-2 text-right">{number(d.views || 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </div>

        <div>
          <h3 className="mb-6 font-medium">What they did in the last 30 days</h3>
          <ul className="m-0 space-y-5 p-0">
            {steps.map(([name, value]) => (
              <li key={name} className="flex items-center">
                <span className="w-38 shrink-0">{name}</span>
                <span className="flex flex-1 items-center gap-2.5 font-medium">
                  <span
                    aria-hidden
                    className="h-4 rounded-r bg-ink"
                    style={{ width: `${(value / most) * 75}%` }}
                  />
                  {number(value)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Visitors;

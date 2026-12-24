import React, { useState } from "react";
import { Link } from "react-router-dom";
import useFetchCollection from "../CustomHooks/useFetchCollection";
import Avatar from "../ui/Avatar";
import Loading from "../ui/Loading";
import Pages from "../ui/Pages";
import { formatPrice } from "../../utils/formatPrice";
import { allUsers } from "../../utils/users";
import { Chips, PageTitle, Search, Showing } from "./parts";

const PER_PAGE = 10;
const COLUMNS =
  "md:grid-cols-[minmax(0,1fr)_110px_70px_100px] xl:grid-cols-[minmax(0,1fr)_130px_120px_120px_70px_110px] md:gap-5";

const FILTERS = {
  All: () => true,
  "With orders": (user) => user.orders > 0,
  "No orders yet": (user) => user.orders === 0,
};

const day = (time) =>
  time?.toDate?.().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }) || "–";

const words = (count) => `${count} ${count === 1 ? "order" : "orders"}`;

function Users({ orders, isLoading }) {
  const saved = useFetchCollection("users");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  if (isLoading || saved.isLoading) return <Loading />;

  const users = allUsers(saved.data, orders);
  const typed = search.trim().toLowerCase();
  const list = users.filter(
    (u) =>
      FILTERS[filter](u) &&
      `${u.name || ""} ${u.email} ${u.phone || ""}`.toLowerCase().includes(typed)
  );
  const pages = Math.ceil(list.length / PER_PAGE);
  const now = Math.min(page, pages || 1);

  return (
    <>
      <PageTitle
        title="Users"
        text="People with an account. Older accounts appear when they visit again."
      >
        <Search
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          placeholder="Search name or email"
        />
      </PageTitle>
      {saved.failed && (
        <p className="mb-6 bg-cloud p-6">
          The database does not allow the list of users yet, so you only see
          people with an order. Copy the new firestore.rules file to Firebase,
          Firestore Database, Rules, and press Publish.
        </p>
      )}
      <Chips
        label="Users"
        options={Object.keys(FILTERS).map((name) => ({
          value: name,
          label: name,
          count: users.filter(FILTERS[name]).length,
        }))}
        value={filter}
        onChange={(value) => {
          setFilter(value);
          setPage(1);
        }}
      />

      <div
        aria-hidden
        className={`hidden border-b border-line pb-2.5 text-sm font-medium text-mute md:grid ${COLUMNS}`}
      >
        <span>User</span>
        <span className="max-xl:hidden">Phone</span>
        <span className="max-xl:hidden">Joined</span>
        <span>Last visit</span>
        <span>Orders</span>
        <span className="text-right">Spent</span>
      </div>
      {list.length === 0 && (
        <p className="py-16 text-center text-mute">
          {users.length ? "No users match." : "No users yet."}
        </p>
      )}
      <ul className="m-0 p-0">
        {list.slice((now - 1) * PER_PAGE, now * PER_PAGE).map((u) => (
          <li
            key={u.id}
            className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-b border-line py-4 ${COLUMNS}`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <Avatar photo={u.photo}>
                <span
                  aria-hidden
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cloud font-medium uppercase"
                >
                  {(u.name || u.email)[0]}
                </span>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate font-medium">
                  {u.name || u.email.split("@")[0]}
                  {u.email === import.meta.env.REACT_APP_ADMIN_EMAIL && (
                    <span className="ml-2 rounded-full bg-ink px-2 py-0.5 text-xs text-white">
                      Owner
                    </span>
                  )}
                </p>
                <p className="truncate text-sm text-mute">{u.email}</p>
              </div>
            </div>
            <span className="max-xl:hidden">{u.phone || "–"}</span>
            <span className="max-xl:hidden">{day(u.CreateAt)}</span>
            <span className="max-md:hidden">{day(u.lastSeen)}</span>
            <span className="max-md:hidden">
              {u.orders > 0 ? (
                <Link
                  to={`/admin/vieworder?q=${encodeURIComponent(u.email)}`}
                  aria-label={`${words(u.orders)} from ${u.name || u.email}`}
                  className="font-medium underline underline-offset-3"
                >
                  {u.orders}
                </Link>
              ) : (
                0
              )}
            </span>
            <div className="text-right font-medium">
              {formatPrice(u.spent)}
              {u.orders > 0 ? (
                <Link
                  to={`/admin/vieworder?q=${encodeURIComponent(u.email)}`}
                  className="block text-sm font-normal text-mute underline underline-offset-3 md:hidden"
                >
                  {words(u.orders)}
                </Link>
              ) : (
                <span className="block text-sm font-normal text-mute md:hidden">
                  No orders
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Showing page={now} perPage={PER_PAGE} total={list.length} />
        <Pages page={now} count={pages} onChange={setPage} />
      </div>
    </>
  );
}

export default Users;

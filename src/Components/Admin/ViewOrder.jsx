import React, { useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FiTrash2 } from "react-icons/fi";
import Loading from "../ui/Loading";
import Pages from "../ui/Pages";
import { formatPrice } from "../../utils/formatPrice";
import {
  cartCount,
  orderNumber,
  orderTime,
  STATUSES,
} from "../../utils/orders";
import DeleteDialog from "./DeleteDialog";
import { Chips, PageTitle, Search, Showing, Status } from "./parts";

const PER_PAGE = 10;

const customer = (order) => order.shippingAddress?.name || order.userEmail || "";

const shortDate = (order) =>
  orderTime(order)?.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "2-digit",
    hour: "numeric",
    minute: "2-digit",
  }) || order.orderDate;

function ViewOrder({ orders, isLoading }) {
  const [status, setStatus] = useState("All");
  // The Users page opens this page with an email address in "q"
  const [params] = useSearchParams();
  const [search, setSearch] = useState(params.get("q") || "");
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState(null);
  const dialog = useRef(null);

  if (isLoading) return <Loading />;

  const words = search.trim().toLowerCase();
  const list = orders.filter(
    (o) =>
      (status === "All" || o.orderStatus === status) &&
      `${orderNumber(o.id)} ${o.id} ${customer(o)} ${o.userEmail}`
        .toLowerCase()
        .includes(words)
  );
  const pages = Math.ceil(list.length / PER_PAGE);
  const now = Math.min(page, pages || 1);

  const options = ["All", ...STATUSES].map((name) => ({
    value: name,
    label: name,
    count:
      name === "All"
        ? orders.length
        : orders.filter((o) => o.orderStatus === name).length,
  }));
  const placed = options[1].count;
  const columns =
    "md:grid-cols-[90px_1fr_110px_100px] xl:grid-cols-[90px_190px_1fr_60px_80px_120px_110px] md:gap-5";

  return (
    <>
      <PageTitle
        title="Orders"
        text={
          placed
            ? `${placed} new ${placed === 1 ? "order" : "orders"} to prepare`
            : "No new orders to prepare"
        }
      >
        <Search
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          placeholder="Search order or customer"
        />
      </PageTitle>
      <Chips
        label="Status"
        options={options}
        value={status}
        onChange={(value) => {
          setStatus(value);
          setPage(1);
        }}
      />

      <div
        aria-hidden
        className={`hidden border-b border-line pr-15 pb-2.5 text-sm font-medium text-mute md:grid ${columns}`}
      >
        <span>Order</span>
        <span className="max-xl:hidden">Date</span>
        <span>Customer</span>
        <span className="max-xl:hidden">Items</span>
        <span className="max-xl:hidden">Payment</span>
        <span>Status</span>
        <span className="text-right">Total</span>
      </div>
      {list.length === 0 && (
        <p className="py-16 text-center text-mute">
          {orders.length ? "No orders match." : "No orders yet."}
        </p>
      )}
      <ul className="m-0 p-0">
        {list.slice((now - 1) * PER_PAGE, now * PER_PAGE).map((o) => (
          <li key={o.id} className="flex items-center gap-4 border-b border-line">
            <Link
              to={`/admin/order-details/${o.id}`}
              className={`grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 py-4 hover:bg-cloud ${columns}`}
            >
              <span className="font-medium">{orderNumber(o.id)}</span>
              <span className="text-charcoal max-xl:hidden">{shortDate(o)}</span>
              <span className="truncate max-md:row-start-2">{customer(o)}</span>
              <span className="max-xl:hidden">{cartCount(o.cartItems || [])}</span>
              <span className="max-xl:hidden">
                {o.paymentMethod === "COD" ? "Cash" : "Paid"}
              </span>
              <span className="max-md:col-start-2 max-md:row-start-2 max-md:text-right">
                <Status status={o.orderStatus} />
              </span>
              <span className="text-right font-medium max-md:col-start-2 max-md:row-start-1">
                {formatPrice(o.orderAmount)}
              </span>
            </Link>
            <button
              type="button"
              aria-label={`Delete order ${orderNumber(o.id)}, ${customer(o)}`}
              onClick={() => {
                setToDelete(o);
                dialog.current.showModal();
              }}
              className="shrink-0 rounded-full bg-cloud p-3 hover:bg-line"
            >
              <FiTrash2 size={18} strokeWidth={1.5} aria-hidden />
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Showing page={now} perPage={PER_PAGE} total={list.length} />
        <Pages page={now} count={pages} onChange={setPage} />
      </div>

      <DeleteDialog
        dialog={dialog}
        name="orders"
        item={toDelete}
        word="order"
        text="It also disappears from the customer's orders and from your earnings. The stock does not change."
        onClose={() => setToDelete(null)}
      >
        {toDelete && (
          <div className="min-w-0">
            <p className="font-medium">
              {orderNumber(toDelete.id)}, {customer(toDelete)}
            </p>
            <p className="text-sm text-mute">
              {formatPrice(toDelete.orderAmount)}, {shortDate(toDelete)},{" "}
              {toDelete.orderStatus}
            </p>
          </div>
        )}
      </DeleteDialog>
    </>
  );
}

export default ViewOrder;

import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { doc, Timestamp, updateDoc } from "firebase/firestore";
import { toast } from "../../utils/toast";
import { FiChevronDown } from "react-icons/fi";
import { db } from "../../Firebase/config";
import useFetchDocument from "../CustomHooks/useFetchDocument";
import Address from "../ui/Address";
import Button from "../ui/Button";
import Loading from "../ui/Loading";
import Message from "../ui/Message";
import OrderItems from "../ui/OrderItems";
import OrderSteps from "../ui/OrderSteps";
import {
  orderDate,
  orderNumber,
  paymentLabel,
  STATUSES,
} from "../../utils/orders";
import { PageTitle } from "./parts";

const Detail = ({ title, children }) => (
  <div className="border-t border-line py-5">
    <h3 className="mb-1.5 font-medium">{title}</h3>
    <div className="break-words text-charcoal">{children}</div>
  </div>
);

function AdminOrderDetails() {
  const { id } = useParams();
  const { document: order, isLoading } = useFetchDocument("orders", id);
  const [busy, setBusy] = useState(false);

  if (isLoading) return <Loading />;
  if (!order) {
    return (
      <Message
        title="We can't find this order"
        actions={[["All orders", "/admin/vieworder"]]}
      />
    );
  }

  const next = STATUSES[STATUSES.indexOf(order.orderStatus) + 1];

  const changeStatus = async (orderStatus) => {
    setBusy(true);
    try {
      await updateDoc(doc(db, "orders", id), {
        orderStatus,
        EditedAt: Timestamp.now(),
      });
      toast.success(`The order is now ${orderStatus.toLowerCase()}`);
    } catch {
      toast.error("The status was not changed. Please try again.");
    }
    setBusy(false);
  };

  return (
    <>
      <PageTitle
        title={`Order ${orderNumber(id)}`}
        text={`Placed ${orderDate(order, true)}`}
      >
        {next && (
          <Button
            disabled={busy}
            onClick={() => changeStatus(next)}
            className="max-md:w-full"
          >
            Mark as {next.toLowerCase()}
          </Button>
        )}
      </PageTitle>

      <section className="mb-10 bg-cloud p-5 md:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-medium">Status: {order.orderStatus}</h2>
          <label className="flex items-center gap-3 text-sm text-mute">
            Need another status?
            <span className="relative text-ink">
              <select
                value={order.orderStatus}
                disabled={busy}
                onChange={(e) => changeStatus(e.target.value)}
                className="h-10 cursor-pointer appearance-none rounded-full border border-edge bg-white pr-10 pl-4 font-medium hover:border-ink"
              >
                {STATUSES.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
              <FiChevronDown
                size={16}
                aria-hidden
                className="pointer-events-none absolute top-3 right-4"
              />
            </span>
          </label>
        </div>
        <OrderSteps status={order.orderStatus} />
      </section>

      <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_360px] xl:gap-16">
        <section>
          <h2 className="mb-5 text-2xl font-medium">Items</h2>
          <OrderItems items={order.cartItems || []} total={order.orderAmount} />
        </section>
        <section>
          <h2 className="mb-5 text-2xl font-medium">Details</h2>
          <Detail title="Customer">
            <p>{order.shippingAddress?.name}</p>
            <a href={`mailto:${order.userEmail}`} className="underline underline-offset-3">
              {order.userEmail}
            </a>
          </Detail>
          <Detail title="Shipping address">
            <Address address={order.shippingAddress} />
          </Detail>
          <Detail title="Payment">{paymentLabel(order)}</Detail>
        </section>
      </div>
    </>
  );
}

export default AdminOrderDetails;

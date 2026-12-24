import React, { useState } from "react";
import { useSelector } from "react-redux";
import useFetchCollection from "../../Components/CustomHooks/useFetchCollection";
import Button from "../../Components/ui/Button";
import Loading from "../../Components/ui/Loading";
import LoginNeeded from "../../Components/ui/LoginNeeded";
import Message from "../../Components/ui/Message";
import OrderSteps from "../../Components/ui/OrderSteps";
import Pages from "../../Components/ui/Pages";
import Photo from "../../Components/ui/Photo";
import { formatPrice } from "../../utils/formatPrice";
import { orderDate, orderNumber } from "../../utils/orders";

const PER_PAGE = 10;

function MyOrders() {
  const { userId } = useSelector((state) => state.auth);
  const { data, isLoading } = useFetchCollection("orders", "userId", userId);
  const [page, setPage] = useState(1);

  if (isLoading) return <Loading />;
  if (data.length === 0) {
    return (
      <Message
        title="No orders yet"
        text="When you buy something, you can follow it here."
        actions={[["Shop all products", "/products"]]}
      />
    );
  }

  // The newest order that is still on its way gets the big box at the top
  const active = data.find((o) => o.orderStatus !== "Delivered");
  const others = data.filter((o) => o !== active);
  const shown = others.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="mx-auto max-w-[1200px] px-4 pt-8 pb-16 md:px-12 md:pt-12">
      <h1 className="mb-6 text-[28px] font-medium md:text-[32px]">My orders</h1>

      {active && (
        <section className="mb-4 bg-cloud p-5 md:p-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-medium">{active.orderStatus}</h2>
              <p className="text-mute">
                Order {orderNumber(active.id)}, {orderDate(active)}
              </p>
            </div>
            <Button to={`/order-details/${active.id}`}>View order</Button>
          </div>
          <OrderSteps status={active.orderStatus} />
        </section>
      )}

      <ul className="m-0 p-0">
        {shown.map((order) => (
          <li
            key={order.id}
            className="flex flex-wrap items-center gap-x-5 gap-y-4 border-b border-line py-6"
          >
            <div className="flex gap-2">
              {(order.cartItems || []).slice(0, 2).map((item) => (
                <Photo key={item.id} product={item} sizes="80px" className="size-20" />
              ))}
            </div>
            <div className="min-w-40 flex-1">
              <h2 className="font-medium">Order {orderNumber(order.id)}</h2>
              <p className="text-sm text-mute">{orderDate(order)}</p>
              <p
                className={`text-sm font-medium ${
                  order.orderStatus === "Delivered" ? "text-[#007d48]" : ""
                }`}
              >
                {order.orderStatus}
              </p>
            </div>
            <div className="flex w-full items-center justify-between gap-6 sm:w-auto">
              <p className="font-medium">{formatPrice(order.orderAmount)}</p>
              <Button to={`/order-details/${order.id}`} variant="soft" small>
                View order
              </Button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <Pages
          page={page}
          count={Math.ceil(others.length / PER_PAGE)}
          onChange={setPage}
        />
      </div>
    </div>
  );
}

function OrderHistory() {
  return (
    <LoginNeeded>
      <main className="tw bg-white">
        <MyOrders />
      </main>
    </LoginNeeded>
  );
}

export default OrderHistory;

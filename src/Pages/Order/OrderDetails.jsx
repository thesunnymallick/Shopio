import React from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import useFetchDocument from "../../Components/CustomHooks/useFetchDocument";
import Address from "../../Components/ui/Address";
import Button from "../../Components/ui/Button";
import Loading from "../../Components/ui/Loading";
import LoginNeeded from "../../Components/ui/LoginNeeded";
import Message from "../../Components/ui/Message";
import OrderItems from "../../Components/ui/OrderItems";
import OrderSteps from "../../Components/ui/OrderSteps";
import { orderDate, orderNumber, paymentLabel } from "../../utils/orders";

function Order() {
  const { id } = useParams();
  const { userId } = useSelector((state) => state.auth);
  const { document: order, isLoading } = useFetchDocument("orders", id);

  if (isLoading) return <Loading />;
  if (!order || order.userId !== userId) {
    return (
      <Message
        title="We can't find this order"
        text="Check that you are logged in with the account you used to order."
        actions={[["My orders", "/order-history"]]}
      />
    );
  }

  const delivered = order.orderStatus === "Delivered";

  return (
    <div className="mx-auto max-w-[1200px] px-4 pt-8 pb-16 md:px-12 md:pt-12">
      <Link
        to="/order-history"
        className="text-sm font-medium underline underline-offset-3"
      >
        My orders
      </Link>
      <h1 className="mt-4 text-[28px] leading-tight font-medium md:text-[32px]">
        {order.orderStatus}
      </h1>
      <p className="mb-8 text-mute">
        Order {orderNumber(id)}, {orderDate(order, true)}
      </p>

      <div className="mb-12 bg-cloud p-5 md:p-8">
        <OrderSteps status={order.orderStatus} />
      </div>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
        <section>
          <h2 className="mb-5 text-2xl font-medium">Items</h2>
          <OrderItems
            items={order.cartItems || []}
            total={order.orderAmount}
            extra={(item) =>
              delivered && (
                <Link
                  to={`/product-review/${item.id}`}
                  className="mt-1 inline-block text-sm font-medium underline underline-offset-3"
                >
                  Write a review
                </Link>
              )
            }
          />
        </section>

        <section>
          <h2 className="mb-5 text-2xl font-medium">Details</h2>
          <h3 className="mb-1 font-medium">Shipping to</h3>
          <Address address={order.shippingAddress} />
          <h3 className="mt-6 mb-1 border-t border-line pt-6 font-medium">
            Payment
          </h3>
          <p className="text-charcoal">{paymentLabel(order)}</p>
          <Button to="/contact" variant="soft" className="mt-8 w-full">
            Contact us
          </Button>
        </section>
      </div>
    </div>
  );
}

function OrderDetails() {
  return (
    <LoginNeeded>
      <main className="tw bg-white">
        <Order />
      </main>
    </LoginNeeded>
  );
}

export default OrderDetails;

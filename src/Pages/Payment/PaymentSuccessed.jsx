import React from "react";
import { useLocation } from "react-router-dom";
import Message from "../../Components/ui/Message";
import { orderNumber } from "../../utils/orders";

function PaymentSuccessed() {
  const orderId = useLocation().state?.orderId;

  return (
    <main className="tw">
      <Message
        word="Thank you"
        title={orderId ? `Order ${orderNumber(orderId)} is placed` : "Your order is placed"}
        text="You can follow each step in My orders, from placed to delivered."
        actions={[
          ["View order", orderId ? `/order-details/${orderId}` : "/order-history"],
          ["Continue shopping", "/products"],
        ]}
      />
    </main>
  );
}

export default PaymentSuccessed;

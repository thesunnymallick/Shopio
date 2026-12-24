import React from "react";
import { useLocation } from "react-router-dom";
import Message from "../../Components/ui/Message";

function ReviewSubmit() {
  const productId = useLocation().state?.productId;

  return (
    <main className="tw">
      <Message
        word="Thanks"
        title="Your review is saved"
        text="It helps the next person choose."
        actions={[
          productId
            ? ["See your review", `/productDetails/${productId}`]
            : ["My orders", "/order-history"],
          ["Continue shopping", "/products"],
        ]}
      />
    </main>
  );
}

export default ReviewSubmit;

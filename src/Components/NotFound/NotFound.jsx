import React from "react";
import Message from "../ui/Message";
import { useSeo } from "../../utils/seo";

function NotFound() {
  useSeo({ title: "Page not found", hidden: true });

  return (
    <main className="tw">
      <Message
        word="404"
        title="We can't find this page"
        text="The link may be old, or there is a small mistake in the address."
        actions={[
          ["Back to home", "/"],
          ["Shop all products", "/products"],
        ]}
      />
    </main>
  );
}

export default NotFound;

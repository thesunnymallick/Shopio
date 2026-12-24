import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { addDoc, collection, Timestamp } from "firebase/firestore";
import { toast } from "../../utils/toast";
import useProducts from "../../Components/CustomHooks/useProducts";
import Button from "../../Components/ui/Button";
import Field from "../../Components/ui/Field";
import Loading from "../../Components/ui/Loading";
import LoginNeeded from "../../Components/ui/LoginNeeded";
import Message from "../../Components/ui/Message";
import Photo from "../../Components/ui/Photo";
import { Star } from "../../Components/ui/Stars";
import { db } from "../../Firebase/config";
import { categoryLabel } from "../../utils/categories";

function ReviewForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, isLoading } = useProducts();
  const { userId, userName } = useSelector((state) => state.auth);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [busy, setBusy] = useState(false);
  const product = products.find((p) => p.id === id);

  if (isLoading) return <Loading />;
  if (!product) {
    return (
      <Message
        title="We can't find this product"
        text="It is not in the shop any more."
        actions={[["My orders", "/order-history"]]}
      />
    );
  }

  const onSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await addDoc(collection(db, "reviews"), {
        userId,
        userName,
        rating,
        review: review.trim(),
        productId: id,
        reviewDate: new Date().toLocaleDateString("en-IN"),
        CreateAt: Timestamp.now(),
      });
      navigate("/review-submit", { replace: true, state: { productId: id } });
    } catch {
      toast.error("Your review was not saved. Please try again.");
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-[600px] px-4 pt-8 pb-16 md:pt-12">
      <h1 className="mb-6 text-[28px] font-medium md:text-[32px]">
        Write a review
      </h1>
      <div className="mb-8 flex items-center gap-4 border-b border-line pb-8">
        <Photo product={product} sizes="96px" className="size-24" />
        <div className="min-w-0">
          <p className="font-medium">{product.name}</p>
          <p className="text-sm text-mute">{categoryLabel(product.category)}</p>
        </div>
      </div>

      <form onSubmit={onSubmit}>
        <fieldset className="mb-6">
          <legend className="mb-2 text-sm font-medium">Your rating</legend>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((n) => (
              <label
                key={n}
                className="cursor-pointer rounded-md py-1 pr-2 has-focus-visible:outline-2"
              >
                <input
                  type="radio"
                  name="rating"
                  value={n}
                  required
                  checked={rating === n}
                  onChange={() => setRating(n)}
                  className="sr-only"
                />
                <Star on={n <= rating} size={36} />
                <span className="sr-only">
                  {n} {n === 1 ? "star" : "stars"}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <Field
          as="textarea"
          label="Your review"
          hint="What do you like? What could be better? Other customers see your name and review."
          value={review}
          onChange={(e) => setReview(e.target.value)}
          maxLength={1000}
          required
        />
        <Button
          type="submit"
          className="mt-6 w-full sm:w-auto"
          disabled={busy || !rating || !review.trim()}
        >
          {busy ? "Sending…" : "Send review"}
        </Button>
      </form>
    </div>
  );
}

function ReviewProduct() {
  return (
    <LoginNeeded>
      <main className="tw bg-white">
        <ReviewForm />
      </main>
    </LoginNeeded>
  );
}

export default ReviewProduct;

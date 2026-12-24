import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { toast } from "../../utils/toast";
import { db } from "../../Firebase/config";
import { brandName } from "../../utils/brands";

let listening = false;

// All products, newest first. The first page that needs them starts one live
// connection, and every other page then has the list immediately.
export default function useProducts() {
  const dispatch = useDispatch();
  const { products, isLoaded } = useSelector((state) => state.products);

  useEffect(() => {
    if (listening) return;
    listening = true;
    onSnapshot(
      query(collection(db, "products"), orderBy("CreateAt", "desc")),
      (snapshot) =>
        dispatch({
          type: "STORE_PRODUCTS",
          payload: snapshot.docs.map((doc) => {
            const data = doc.data();
            return {
              des: "",
              category: "",
              ...data,
              id: doc.id,
              name: (data.name || "").trim(),
              brand: brandName(data.brand),
              price: Number(data.price) || 0,
              inStock: Number(data.inStock) || 0,
            };
          }),
        }),
      () => {
        listening = false;
        toast.error("Products could not be loaded. Please refresh the page.");
        dispatch({ type: "PRODUCTS_FAILED" });
      }
    );
  }, [dispatch]);

  return { products, isLoading: !isLoaded };
}

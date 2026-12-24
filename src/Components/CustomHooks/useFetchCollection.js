import { collection, onSnapshot, orderBy, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { toast } from "../../utils/toast";
import { db } from "../../Firebase/config";

const time = (item) => item.CreateAt?.seconds || 0;

// Live list from Firebase, newest first. Give field and value to download only
// the matching items, for example useFetchCollection("orders", "userId", id).
// Nothing is downloaded while the value is still unknown (null).
const useFetchCollection = (name, field, value) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setData([]);
    setIsLoading(true);
    setFailed(false);
    if (field && !value) return undefined;

    return onSnapshot(
      query(
        collection(db, name),
        field ? where(field, "==", value) : orderBy("CreateAt", "desc")
      ),
      (snapshot) => {
        const list = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
        setData(field ? list.sort((a, b) => time(b) - time(a)) : list);
        setIsLoading(false);
      },
      () => {
        toast.error(`The ${name} could not be loaded. Please refresh the page.`);
        setFailed(true);
        setIsLoading(false);
      }
    );
  }, [name, field, value]);

  return { data, isLoading, failed };
};

export default useFetchCollection;

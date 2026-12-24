import { doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { toast } from "../../utils/toast";
import { db } from "../../Firebase/config";

// One live item from Firebase. "document" is null when it does not exist.
function useFetchDocument(name, id) {
  const [document, setDocument] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setDocument(null);
    setIsLoading(true);

    return onSnapshot(
      doc(db, name, id),
      (snapshot) => {
        setDocument(
          snapshot.exists() ? { ...snapshot.data(), id: snapshot.id } : null
        );
        setIsLoading(false);
      },
      () => {
        toast.error("This page could not be loaded. Please refresh it.");
        setIsLoading(false);
      }
    );
  }, [name, id]);

  return { document, isLoading };
}

export default useFetchDocument;

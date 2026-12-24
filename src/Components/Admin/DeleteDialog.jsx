import React, { useState } from "react";
import { deleteDoc, doc } from "firebase/firestore";
import { toast } from "../../utils/toast";
import { db } from "../../Firebase/config";
import Button from "../ui/Button";

// Asks before something is deleted. "name" is the collection in Firebase,
// "item" the thing to delete and "word" what people call it, like "order".
function DeleteDialog({ dialog, name, item, word, text, onClose, children }) {
  const [busy, setBusy] = useState(false);

  const onDelete = async () => {
    setBusy(true);
    try {
      await deleteDoc(doc(db, name, item.id));
      toast.success(`The ${word} is deleted`);
      dialog.current.close();
    } catch {
      toast.error(`The ${word} was not deleted. Please try again.`);
    }
    setBusy(false);
  };

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="delete-title"
      className="m-auto w-[calc(100%-32px)] max-w-[480px] bg-white p-6 text-ink backdrop:bg-black/50 md:p-8"
    >
      {item && (
        <>
          <h2 id="delete-title" className="text-2xl font-medium">
            Delete this {word}?
          </h2>
          <div className="my-6 flex items-center gap-4">{children}</div>
          <p className="mb-6">{text} You can&apos;t undo this.</p>
          <div className="grid gap-2 sm:grid-cols-2">
            <Button variant="outline" onClick={() => dialog.current.close()}>
              Keep {word}
            </Button>
            <Button variant="danger" className="px-4!" disabled={busy} onClick={onDelete}>
              {busy ? "Deleting…" : `Delete ${word}`}
            </Button>
          </div>
        </>
      )}
    </dialog>
  );
}

export default DeleteDialog;

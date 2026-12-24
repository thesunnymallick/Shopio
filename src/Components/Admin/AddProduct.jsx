import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addDoc, collection, doc, Timestamp, updateDoc } from "firebase/firestore";
import { toast } from "../../utils/toast";
import { FiUploadCloud } from "react-icons/fi";
import { db } from "../../Firebase/config";
import useProducts from "../CustomHooks/useProducts";
import Button from "../ui/Button";
import Field from "../ui/Field";
import Loading from "../ui/Loading";
import Message from "../ui/Message";
import Photo from "../ui/Photo";
import { CATEGORIES } from "../../utils/categories";
import { stockPhoto } from "../../utils/stockPhotos";
import { uploadImage } from "../../utils/uploadImage";
import { PageTitle } from "./parts";

const EMPTY = {
  name: "",
  price: "",
  inStock: "",
  category: "",
  brand: "",
  des: "",
  uploadImg: "",
};

function PhotoField({ product, onUpload, progress, setProgress }) {
  const uploading = progress !== null;

  const onChange = async (e) => {
    const input = e.target;
    const file = input.files[0];
    if (!file) return;
    setProgress(0);
    try {
      onUpload(await uploadImage(file, setProgress));
    } catch (error) {
      toast.error(error.message);
    }
    setProgress(null);
    input.value = ""; // the same file can be chosen again
  };

  return (
    <div>
      <p className="mb-2 text-sm font-medium">Photo</p>
      <label className="group block cursor-pointer has-focus-visible:outline-2 has-focus-visible:outline-offset-3">
        {product.uploadImg ? (
          <Photo
            product={product}
            alt="The photo of this product"
            sizes="(min-width: 1024px) 400px, 100vw"
          />
        ) : (
          <span className="flex aspect-square flex-col items-center justify-center gap-3 bg-cloud text-mute group-hover:bg-line">
            <FiUploadCloud size={32} strokeWidth={1.5} aria-hidden />
            No photo yet
          </span>
        )}
        {uploading && (
          <span className="mt-3 block h-1.5 rounded-full bg-line">
            <span
              className="block h-full rounded-full bg-ink transition-[width]"
              style={{ width: `${progress}%` }}
            />
          </span>
        )}
        <span className="mt-3 inline-block text-sm font-medium underline underline-offset-3">
          {uploading
            ? `Uploading… ${progress}%`
            : product.uploadImg
            ? "Change photo"
            : "Choose photo"}
        </span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          disabled={uploading}
          onChange={onChange}
          className="sr-only"
        />
      </label>
      {stockPhoto(product.uploadImg) && (
        <p className="mt-2 text-sm font-medium text-sale">
          This is a sample photo of a similar product. Upload the real one.
        </p>
      )}
      <p className="mt-2 text-sm text-mute">
        Best result: a square photo, 1000 px or larger, on a plain background.
        JPG, PNG or WebP, up to 10 MB.
      </p>
    </div>
  );
}

// "saved" is the product to edit. Without it, this form adds a new product.
function ProductForm({ saved, brands }) {
  const navigate = useNavigate();
  const [product, setProduct] = useState({ ...EMPTY, ...saved });
  const [progress, setProgress] = useState(null); // photo upload, null when idle
  const [busy, setBusy] = useState(false);

  const bind = (name) => ({
    name,
    value: product[name],
    onChange: (e) => setProduct({ ...product, [name]: e.target.value }),
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    const now = Timestamp.now();
    const data = {
      name: product.name.trim(),
      price: Number(product.price),
      inStock: Number(product.inStock),
      category: product.category,
      brand: product.brand.trim(),
      des: product.des.trim(),
      uploadImg: product.uploadImg || "",
    };
    setBusy(true);
    try {
      if (saved) {
        await updateDoc(doc(db, "products", saved.id), { ...data, EditedAt: now });
      } else {
        await addDoc(collection(db, "products"), { ...data, CreateAt: now });
      }
      toast.success(saved ? "Your changes are saved" : "The product is added");
      navigate("/admin/allproduct");
    } catch {
      toast.error("The product was not saved. Please try again.");
      setBusy(false);
    }
  };

  // An old product can have a category that is not in the list any more
  const oldCategory =
    saved?.category && !CATEGORIES.some((c) => c.value === saved.category);

  return (
    <form onSubmit={onSubmit}>
      <PageTitle
        title={saved ? "Edit product" : "Add product"}
        text={
          saved
            ? "Customers see changes as soon as you save"
            : "Customers see it as soon as you save"
        }
      >
        <Button to="/admin/allproduct" variant="outline" className="max-md:flex-1">
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={busy || progress !== null}
          className="px-6! max-md:flex-1"
        >
          {busy ? "Saving…" : "Save product"}
        </Button>
      </PageTitle>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,640px)_minmax(0,400px)] lg:gap-16">
        <div className="grid content-start gap-5 sm:grid-cols-2">
          <Field label="Name" className="sm:col-span-2" required {...bind("name")} />
          <Field
            label="Price (₹)"
            type="number"
            min="1"
            step="any"
            required
            {...bind("price")}
          />
          <Field
            label="Stock"
            type="number"
            min="0"
            step="1"
            required
            {...bind("inStock")}
          />
          <Field label="Category" as="select" required {...bind("category")}>
            <option value="">Choose a category</option>
            {CATEGORIES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
            {oldCategory && <option>{saved.category}</option>}
          </Field>
          <div>
            <Field
              label="Brand"
              list="brands"
              autoComplete="off"
              required
              {...bind("brand")}
            />
            <datalist id="brands">
              {brands.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </div>
          <Field
            label="Description"
            as="textarea"
            rows={6}
            className="sm:col-span-2"
            required
            {...bind("des")}
          />
        </div>
        <PhotoField
          product={product}
          progress={progress}
          setProgress={setProgress}
          onUpload={(url) => setProduct((p) => ({ ...p, uploadImg: url }))}
        />
      </div>
    </form>
  );
}

function AddProduct() {
  const { id } = useParams();
  const { products, isLoading } = useProducts();

  if (isLoading) return <Loading />;

  const saved = products.find((p) => p.id === id);
  if (id !== "ADD" && !saved) {
    return (
      <Message
        title="We can't find this product"
        text="It may be deleted already."
        actions={[["All products", "/admin/allproduct"]]}
      />
    );
  }

  const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))].sort();
  return <ProductForm key={id} saved={saved} brands={brands} />;
}

export default AddProduct;

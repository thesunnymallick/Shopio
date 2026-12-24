import React, { useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FiAlertTriangle, FiEdit2, FiTrash2 } from "react-icons/fi";
import useProducts from "../CustomHooks/useProducts";
import Button from "../ui/Button";
import Loading from "../ui/Loading";
import Pages from "../ui/Pages";
import Photo from "../ui/Photo";
import { CATEGORIES, categoryLabel } from "../../utils/categories";
import { formatPrice } from "../../utils/formatPrice";
import { stockPhoto } from "../../utils/stockPhotos";
import DeleteDialog from "./DeleteDialog";
import { Chips, PageTitle, Search, Showing } from "./parts";

const PER_PAGE = 10;
const LOW_STOCK = 3;

// Which products each chip shows. "photo" means the shop shows a stock photo,
// because the real one was lost.
const SHOW = {
  all: () => true,
  low: (p) => p.inStock <= LOW_STOCK,
  photo: (p) => !p.uploadImg || Boolean(stockPhoto(p.uploadImg)),
};
CATEGORIES.forEach(({ value }) => {
  SHOW[value] = (p) => p.category === value;
});

const Stock = ({ count }) => {
  if (count <= 0) return <span className="font-medium text-sale">Sold out</span>;
  if (count > LOW_STOCK) {
    return (
      <>
        {count}
        <span className="md:hidden"> in stock</span>
      </>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-medium text-sale">
      <FiAlertTriangle size={16} aria-hidden />
      Low, {count} left
    </span>
  );
};

function AllProduct() {
  const { products, isLoading } = useProducts();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState(null);
  const dialog = useRef(null);

  if (isLoading) return <Loading />;

  const show = SHOW[params.get("show")] ? params.get("show") : "all";
  const words = search.trim().toLowerCase();
  const list = products
    .filter(SHOW[show])
    .filter((p) => `${p.name} ${p.brand}`.toLowerCase().includes(words));
  const pages = Math.ceil(list.length / PER_PAGE);
  const now = Math.min(page, pages || 1); // the last page can disappear

  const options = [
    ["all", "All"],
    ...CATEGORIES.map((c) => [c.value, c.label]),
    ["low", "Low stock"],
    ["photo", "Needs photo"],
  ].map(([value, label]) => ({
    value,
    label,
    count: products.filter(SHOW[value]).length,
  }));

  const round = "rounded-full bg-cloud p-3 hover:bg-line";
  const columns =
    "md:grid-cols-[64px_minmax(0,1fr)_110px_100px_120px_96px] md:gap-6";

  return (
    <>
      <PageTitle title="Products" text={`${products.length} products in your store`}>
        <Search
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          placeholder="Search by name"
        />
        <Button to="/admin/addproduct/ADD" className="max-md:w-full">
          Add product
        </Button>
      </PageTitle>
      <Chips
        label="Show"
        options={options}
        value={show}
        onChange={(value) => {
          setParams(value === "all" ? {} : { show: value }, { replace: true });
          setPage(1);
        }}
      />

      <div
        aria-hidden
        className={`hidden border-b border-line pb-2.5 text-sm font-medium text-mute md:grid ${columns}`}
      >
        <span>Photo</span>
        <span>Name</span>
        <span>Category</span>
        <span>Price</span>
        <span>Stock</span>
      </div>
      {list.length === 0 && (
        <p className="py-16 text-center text-mute">No products match.</p>
      )}
      <ul className="m-0 p-0">
        {list.slice((now - 1) * PER_PAGE, now * PER_PAGE).map((p) => (
          <li
            key={p.id}
            className={`grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-x-4 border-b border-line py-3 ${columns}`}
          >
            <Photo product={p} sizes="64px" className="size-16 max-md:row-span-2" />
            <div className="min-w-0 max-md:self-end">
              <p className="font-medium md:truncate">{p.name}</p>
              <p className="text-sm text-mute max-md:hidden">{p.brand}</p>
            </div>
            <span className="max-md:hidden">{categoryLabel(p.category)}</span>
            <p className="font-medium max-md:col-start-2 max-md:self-start max-md:text-sm">
              {formatPrice(p.price)}
              <span className="ml-3 font-normal text-mute md:hidden">
                <Stock count={p.inStock} />
              </span>
            </p>
            <span className="text-sm max-md:hidden">
              <Stock count={p.inStock} />
            </span>
            <div className="flex gap-2 max-md:col-start-3 max-md:row-span-2 max-md:row-start-1">
              <Link
                to={`/admin/addproduct/${p.id}`}
                aria-label={`Edit ${p.name}`}
                className={round}
              >
                <FiEdit2 size={18} strokeWidth={1.5} aria-hidden />
              </Link>
              <button
                type="button"
                aria-label={`Delete ${p.name}`}
                onClick={() => {
                  setToDelete(p);
                  dialog.current.showModal();
                }}
                className={round}
              >
                <FiTrash2 size={18} strokeWidth={1.5} aria-hidden />
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Showing page={now} perPage={PER_PAGE} total={list.length} />
        <Pages page={now} count={pages} onChange={setPage} />
      </div>
      <DeleteDialog
        dialog={dialog}
        name="products"
        item={toDelete}
        word="product"
        text="Customers will no longer see it."
        onClose={() => setToDelete(null)}
      >
        {toDelete && (
          <>
            <Photo product={toDelete} sizes="72px" className="size-[72px]" />
            <div className="min-w-0">
              <p className="font-medium">{toDelete.name}</p>
              <p className="text-sm text-mute">
                {formatPrice(toDelete.price)}, {toDelete.inStock} in stock
              </p>
            </div>
          </>
        )}
      </DeleteDialog>
    </>
  );
}

export default AllProduct;

import { Link } from "react-router";

function ProductCard({ product }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link
        to={`/products/${product.id}`}
        className="flex h-52 items-center justify-center rounded-xl bg-gray-50 p-5"
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full max-w-full object-contain"
        />
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-indigo-600">
          {product.category}
        </p>

        <h2 className="line-clamp-2 min-h-12 font-semibold text-gray-900">
          {product.title}
        </h2>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="text-lg font-bold text-gray-900">
            ${product.price}
          </span>

          <Link
            to={`/products/${product.id}`}
            className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;

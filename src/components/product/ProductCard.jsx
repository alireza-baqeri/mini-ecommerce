import { Link } from "react-router-dom";
import { FiEye, FiPlus } from "react-icons/fi";
import { formatCurrency } from "../../utils/formatCurrency";

function ProductCard({ product, dispatch }) {
  const handleAddToCart = () => {
    dispatch({ type: "ADD_TO_CART", payload: product });
  };

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link to={`/products/${product.id}`} className="block border-b border-slate-100 bg-white p-6">
        <img
          src={product.image}
          alt={product.title}
          className="mx-auto h-48 w-48 object-contain"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = "https://placehold.co/400x400?text=Image+Unavailable";
          }}
        />
      </Link>

      <div className="space-y-3 p-4">
        <p className="text-xs font-medium capitalize text-slate-500">
          {product.category}
        </p>

        <h3 className="line-clamp-2 min-h-12 text-sm font-semibold text-slate-900">
          {product.title}
        </h3>

        <div className="flex items-center justify-between">
          <p className="text-lg font-bold text-slate-900">
            {formatCurrency(product.price)}
          </p>

          <div className="flex items-center gap-2">
            <Link
              to={`/products/${product.id}`}
              className="rounded-lg border border-slate-300 p-2 text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
              aria-label={`View details for ${product.title}`}
            >
              <FiEye />
            </Link>
            <button
              type="button"
              onClick={handleAddToCart}
              className="rounded-lg bg-slate-900 p-2 text-white transition hover:bg-slate-700"
              aria-label={`Add ${product.title} to cart`}
            >
              <FiPlus />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiPlus } from "react-icons/fi";
import Spinner from "../components/ui/Spinner";
import ErrorMessage from "../components/ui/ErrorMessage";
import { fetchProductById } from "../services/api";
import { formatCurrency } from "../utils/formatCurrency";

function ProductDetailsPage({ dispatch }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Fetch single product by id
    const getProduct = async () => {
      try {
        setIsLoading(true);
        setError("");
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message || "Failed to load product details.");
      } finally {
        setIsLoading(false);
      }
    };

    getProduct();
  }, [id]);

  if (isLoading) {
    return (
      <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <Spinner />
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <ErrorMessage message={error} />
      </section>
    );
  }

  if (!product) {
    return (
      <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <ErrorMessage message="Product not found." />
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/products"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-700 transition hover:text-slate-900"
      >
        <FiArrowLeft />
        Back to products
      </Link>

      <article className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-2 lg:p-8">
        <div className="rounded-xl border border-slate-100 bg-white p-6">
          <img
            src={product.image}
            alt={product.title}
            className="mx-auto h-72 w-full max-w-sm object-contain"
            onError={(e) => {
              e.currentTarget.src = "https://placehold.co/500x500?text=No+Image";
            }}
          />
        </div>

        <div className="space-y-4">
          <p className="text-sm font-medium capitalize text-slate-500">
            {product.category}
          </p>

          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            {product.title}
          </h1>

          <p className="text-2xl font-extrabold text-slate-900">
            {formatCurrency(product.price)}
          </p>

          <p className="leading-relaxed text-slate-600">{product.description}</p>

          <button
            type="button"
            onClick={() => dispatch({ type: "ADD_TO_CART", payload: product })}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-700"
          >
            <FiPlus />
            Add to Cart
          </button>
        </div>
      </article>
    </section>
  );
}

export default ProductDetailsPage;

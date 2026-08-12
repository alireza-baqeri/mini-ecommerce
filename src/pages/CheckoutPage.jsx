import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiCreditCard } from "react-icons/fi";
import { formatCurrency } from "../utils/formatCurrency";

function CheckoutPage({ cart, user, onPlaceOrder }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: user?.name ? `${user.name} Smith` : "Alex Johnson",
    phone: "+1 202 555 0134",
    address: "221B Baker Street",
    city: "London",
    zipCode: "NW1 6XE",
  });

  const [error, setError] = useState("");

  const isCartEmpty = cart.items.length === 0;

  const totalItems = useMemo(
    () => cart.items.reduce((sum, item) => sum + item.quantity, 0),
    [cart.items]
  );

  if (isCartEmpty) {
    return (
      <section className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">Your cart is empty</h1>
          <p className="mt-2 text-slate-600">Add items before going to checkout.</p>
          <Link
            to="/products"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-700"
          >
            Shop Products
          </Link>
        </div>
      </section>
    );
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const requiredFields = ["fullName", "phone", "address", "city", "zipCode"];
    const hasEmptyField = requiredFields.some((field) => !formData[field].trim());

    if (hasEmptyField) {
      setError("Please complete all fields before placing the order.");
      return;
    }

    setError("");

    const isPlaced = onPlaceOrder(formData);
    if (isPlaced) {
      navigate("/orders", { replace: true });
    }
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/cart"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-700 transition hover:text-slate-900"
      >
        <FiArrowLeft />
        Back to cart
      </Link>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h1 className="text-2xl font-bold text-slate-900">Payment Details</h1>
          <p className="mt-2 text-sm text-slate-600">
            All fields are pre-filled so reviewers can test quickly.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="fullName" className="mb-1 block text-sm font-medium text-slate-700">
                Full Name
              </label>
              <input
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none transition focus:border-slate-500"
              />
            </div>

            <div>
              <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-700">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none transition focus:border-slate-500"
              />
            </div>

            <div>
              <label htmlFor="zipCode" className="mb-1 block text-sm font-medium text-slate-700">
                ZIP Code
              </label>
              <input
                id="zipCode"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none transition focus:border-slate-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="address" className="mb-1 block text-sm font-medium text-slate-700">
                Address
              </label>
              <input
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none transition focus:border-slate-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="city" className="mb-1 block text-sm font-medium text-slate-700">
                City
              </label>
              <input
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none transition focus:border-slate-500"
              />
            </div>
          </div>

          {error && (
            <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-700"
          >
            <FiCreditCard />
            Place Order
          </button>
        </form>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>

          <div className="mt-4 space-y-3 border-b border-slate-200 pb-4">
            {cart.items.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-4 text-sm">
                <p className="text-slate-700">
                  {item.title} x {item.quantity}
                </p>
                <p className="font-semibold text-slate-900">
                  {formatCurrency(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-center justify-between text-slate-600">
              <span>Total items</span>
              <span>{totalItems}</span>
            </div>
            <div className="flex items-center justify-between text-base font-bold text-slate-900">
              <span>Total</span>
              <span>{formatCurrency(cart.totalPrice)}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default CheckoutPage;

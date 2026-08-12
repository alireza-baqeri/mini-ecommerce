import { useNavigate } from "react-router-dom";
import CartItem from "../components/cart/CartItem";
import { formatCurrency } from "../utils/formatCurrency";

function CartPage({ cart, dispatch }) {
  const navigate = useNavigate();
  const isCartEmpty = cart.items.length === 0;

  const handleCheckout = () => {
    navigate("/checkout");
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 pb-32 sm:px-6 lg:px-8 lg:pb-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Your Cart</h1>
        <p className="mt-2 text-sm text-slate-600">
          {cart.totalItems} item{cart.totalItems === 1 ? "" : "s"} in cart
        </p>
      </div>

      {isCartEmpty && (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600 shadow-sm">
          Your cart is empty. Add some products and come back.
        </div>
      )}

      {!isCartEmpty && (
        <>
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="space-y-4">
              {cart.items.map((item) => (
                <CartItem key={item.id} item={item} dispatch={dispatch} />
              ))}
            </div>

            <aside className="hidden h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:block">
              <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>

              <div className="mt-4 space-y-2 border-b border-slate-200 pb-4 text-sm text-slate-600">
                <div className="flex items-center justify-between">
                  <span>Total items</span>
                  <span>{cart.totalItems}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-base font-bold text-slate-900">
                <span>Total</span>
                <span>{formatCurrency(cart.totalPrice)}</span>
              </div>

              <button
                type="button"
                className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-700"
                onClick={handleCheckout}
              >
                Checkout
              </button>

              <button
                type="button"
                onClick={() => dispatch({ type: "CLEAR_CART" })}
                className="mt-3 w-full rounded-xl border border-slate-300 px-4 py-3 font-semibold text-slate-700 transition hover:border-slate-400"
              >
                Clear Cart
              </button>
            </aside>
          </div>

          <div className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] lg:hidden">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-3">
              <div className="flex items-center justify-between text-sm font-semibold text-slate-800">
                <span>Total</span>
                <span>{formatCurrency(cart.totalPrice)}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => dispatch({ type: "CLEAR_CART" })}
                  className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700"
                >
                  Clear Cart
                </button>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white"
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default CartPage;

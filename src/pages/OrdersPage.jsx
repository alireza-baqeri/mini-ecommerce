import { formatCurrency } from "../utils/formatCurrency";

function OrdersPage({ orders }) {
  const hasOrders = orders.length > 0;

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900">My Orders</h1>
      <p className="mt-2 text-sm text-slate-600">
        Track all your previous orders in one place.
      </p>

      {!hasOrders && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-slate-600">No orders yet. Complete checkout to create your first order.</p>
        </div>
      )}

      {hasOrders && (
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <article
              key={order.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-sm font-medium text-slate-600">Order #{order.id}</p>
                  <p className="text-xs text-slate-500">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <p className="text-sm font-semibold text-emerald-700">{order.status}</p>
              </div>

              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={`${order.id}-${item.id}`} className="flex items-center justify-between text-sm">
                    <p className="text-slate-700">
                      {item.title} x {item.quantity}
                    </p>
                    <p className="font-semibold text-slate-900">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-2 border-t border-slate-200 pt-4 text-sm sm:grid-cols-2">
                <p className="text-slate-600">
                  <span className="font-semibold text-slate-800">Address:</span>{" "}
                  {order.shipping.address}, {order.shipping.city}
                </p>
                <p className="text-slate-600">
                  <span className="font-semibold text-slate-800">ZIP:</span>{" "}
                  {order.shipping.zipCode}
                </p>
                <p className="text-slate-600">
                  <span className="font-semibold text-slate-800">Phone:</span>{" "}
                  {order.shipping.phone}
                </p>
                <p className="text-slate-900 font-bold">
                  Total: {formatCurrency(order.totalPrice)}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default OrdersPage;

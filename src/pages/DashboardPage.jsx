import { Link } from "react-router-dom";
import { FiPackage, FiUser, FiShoppingCart } from "react-icons/fi";

function DashboardPage({ user, cart, orders }) {
  const cards = [
    {
      label: "Items in cart",
      value: cart.totalItems,
      icon: FiShoppingCart,
      to: "/cart",
    },
    {
      label: "My profile",
      value: user?.name || "User",
      icon: FiUser,
      to: "/profile",
    },
    {
      label: "My orders",
      value: orders.length,
      icon: FiPackage,
      to: "/orders",
    },
  ];

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
      <p className="mt-2 text-slate-600">Welcome back, {user?.name || "shopper"}.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <Link
              key={card.label}
              to={card.to}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-3 inline-flex rounded-lg bg-slate-100 p-2 text-slate-700">
                <Icon />
              </div>
              <p className="text-sm text-slate-500">{card.label}</p>
              <p className="mt-1 text-xl font-bold text-slate-900">{card.value}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default DashboardPage;

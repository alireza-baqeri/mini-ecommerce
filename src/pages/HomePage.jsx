import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiShield,
  FiTruck,
  FiRefreshCcw,
  FiStar,
  FiClock,
  FiGift,
} from "react-icons/fi";

const featuredCards = [
  {
    title: "Summer Deals",
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Smart Electronics",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Minimal Jewelry",
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Street Essentials",
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80",
  },
];

const trustItems = [
  {
    icon: FiTruck,
    title: "Fast Shipping",
    description: "Quick and reliable delivery on all items.",
  },
  {
    icon: FiShield,
    title: "Secure Checkout",
    description: "A safe payment flow and protected user routes.",
  },
  {
    icon: FiRefreshCcw,
    title: "Easy Returns",
    description: "Simple return policy for hassle-free shopping.",
  },
];

const reasons = [
  {
    icon: FiStar,
    title: "Quality Products",
    description: "Curated products with clean cards and useful details.",
  },
  {
    icon: FiClock,
    title: "Time-Saving UX",
    description: "Search, sorting, and filters help users find items faster.",
  },
  {
    icon: FiGift,
    title: "Great Offers",
    description: "Regular collections and promo-focused product highlights.",
  },
];

function HomePage() {
  return (
    <>
      <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="space-y-6">
          <p className="inline-flex rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
            Modern React Storefront
          </p>

          <h1 className="text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
            Shop Smarter,
            <span className="block text-slate-600">Fast and Simple</span>
          </h1>

          <p className="max-w-xl text-base text-slate-600 sm:text-lg">
            Discover top picks, complete checkout in minutes, and track order history
            in your account dashboard.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-slate-700"
            >
              Shop Now
              <FiArrowRight />
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:border-slate-400"
            >
              My Account
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80"
            alt="Fashion shopping"
            className="h-72 w-full rounded-2xl object-cover sm:h-96"
          />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
        <h2 className="mb-4 text-2xl font-bold text-slate-900">Featured Collections</h2>
        <div className="flex snap-x gap-4 overflow-x-auto pb-2">
          {featuredCards.map((card) => (
            <article
              key={card.title}
              className="min-w-[280px] snap-start overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:min-w-[340px]"
            >
              <img src={card.image} alt={card.title} className="h-44 w-full object-cover" />
              <div className="p-4">
                <p className="text-sm font-semibold text-slate-900">{card.title}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 pb-12 sm:px-6 md:grid-cols-3 lg:px-8">
        {trustItems.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <Icon className="mb-2 text-xl text-slate-700" />
              <h3 className="font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{item.description}</p>
            </article>
          );
        })}
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-4 pb-12 sm:px-6 lg:grid-cols-2 lg:px-8">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900">Why customers love MiniStore</h3>
          <div className="mt-4 space-y-4">
            {reasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <div key={reason.title} className="flex items-start gap-3">
                  <div className="rounded-lg bg-slate-100 p-2 text-slate-700">
                    <Icon />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{reason.title}</p>
                    <p className="text-sm text-slate-600">{reason.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm">
          <p className="text-sm uppercase tracking-wide text-slate-300">Limited-time offer</p>
          <h3 className="mt-2 text-2xl font-bold">Get 20% off your next order</h3>
          <p className="mt-3 text-slate-200">
            Use code <span className="font-semibold text-white">MINI20</span> at checkout.
            Offer section is for UI showcase and can be connected to real promotions later.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            Explore Deals
            <FiArrowRight />
          </Link>
        </article>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Ready to place your next order?</h3>
              <p className="mt-2 text-slate-600">
                Browse products, add them to cart, and complete checkout in a clean flow.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-700"
            >
              Start Shopping
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;

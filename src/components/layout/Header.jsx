import { Link, NavLink } from "react-router-dom";
import { FiLogIn, FiLogOut, FiShoppingBag, FiShoppingCart, FiUser } from "react-icons/fi";

const navLinkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive
      ? "bg-slate-900 text-white"
      : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
  }`;

function Header({ totalItems, user, onLogout }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-semibold text-slate-900"
        >
          <FiShoppingBag className="text-xl" />
          <span>MiniStore</span>
        </Link>

        <nav className="flex flex-wrap items-center gap-1 sm:gap-2">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={navLinkClass}>
            Products
          </NavLink>
          {user && (
            <NavLink to="/dashboard" className={navLinkClass}>
              Dashboard
            </NavLink>
          )}
          <NavLink to="/cart" className={navLinkClass}>
            <span className="flex items-center gap-2">
              <FiShoppingCart />
              Cart
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-900 px-1 text-xs text-white">
                {totalItems}
              </span>
            </span>
          </NavLink>

          {!user ? (
            <NavLink to="/login" className={navLinkClass}>
              <span className="flex items-center gap-2">
                <FiLogIn />
                Login
              </span>
            </NavLink>
          ) : (
            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700 sm:inline-flex">
                <FiUser /> {user.name}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400"
              >
                <FiLogOut />
                Logout
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;

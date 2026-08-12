import { useEffect, useReducer, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Header from "./components/layout/Header";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Toast from "./components/ui/Toast";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ProfilePage from "./pages/ProfilePage";
import OrdersPage from "./pages/OrdersPage";
import {
  CART_STORAGE_KEY,
  cartReducer,
  getInitialCartState,
} from "./reducers/cartReducer";

const AUTH_STORAGE_KEY = "mini-ecommerce-user";
const ORDERS_STORAGE_KEY = "mini-ecommerce-orders";

function App() {
  const [cart, dispatch] = useReducer(
    cartReducer,
    undefined,
    getInitialCartState
  );

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!savedUser) return null;

    try {
      return JSON.parse(savedUser);
    } catch {
      return null;
    }
  });

  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!savedOrders) return [];

    try {
      return JSON.parse(savedOrders);
    } catch {
      return [];
    }
  });

  const [toast, setToast] = useState(null);

  const showToast = (message, type = "info") => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(null);
    }, 2200);

    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (!user) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return;
    }

    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  const handleLogin = (userData) => {
    setUser(userData);
    showToast(`Welcome, ${userData.name}!`, "success");
  };

  const handleLogout = () => {
    setUser(null);
    showToast("You logged out.", "info");
  };

  const dispatchCart = (action) => {
    dispatch(action);

    if (action.type === "ADD_TO_CART") {
      showToast("Item added to cart.", "success");
    }

    if (action.type === "REMOVE_FROM_CART") {
      showToast("Item removed from cart.", "info");
    }

    if (action.type === "CLEAR_CART") {
      showToast("Cart cleared.", "info");
    }
  };

  const handlePlaceOrder = (shippingDetails) => {
    if (cart.items.length === 0) {
      showToast("Your cart is empty.", "error");
      return false;
    }

    const order = {
      id: `ORD-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: "Paid",
      items: cart.items,
      totalItems: cart.totalItems,
      totalPrice: cart.totalPrice,
      shipping: shippingDetails,
    };

    setOrders((prevOrders) => [order, ...prevOrders]);
    dispatch({ type: "CLEAR_CART" });
    showToast("Order placed successfully.", "success");

    return true;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header totalItems={cart.totalItems} user={user} onLogout={handleLogout} />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/products"
            element={<ProductsPage dispatch={dispatchCart} />}
          />
          <Route
            path="/products/:id"
            element={<ProductDetailsPage dispatch={dispatchCart} />}
          />
          <Route
            path="/cart"
            element={<CartPage cart={cart} dispatch={dispatchCart} />}
          />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute isAuthenticated={Boolean(user)}>
                <CheckoutPage
                  cart={cart}
                  user={user}
                  onPlaceOrder={handlePlaceOrder}
                />
              </ProtectedRoute>
            }
          />

          <Route
            path="/login"
            element={
              <LoginPage onLogin={handleLogin} isAuthenticated={Boolean(user)} />
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute isAuthenticated={Boolean(user)}>
                <DashboardPage user={user} cart={cart} orders={orders} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute isAuthenticated={Boolean(user)}>
                <ProfilePage user={user} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute isAuthenticated={Boolean(user)}>
                <OrdersPage orders={orders} />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Toast toast={toast} onClose={() => setToast(null)} />
      <Analytics />
    </div>
  );
}

export default App;

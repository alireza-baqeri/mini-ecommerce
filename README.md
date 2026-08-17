# MiniStore

MiniStore is a responsive React single-page e-commerce application.
It is designed as a portfolio-ready frontend project with clean structure,
scalable state management, and practical product flows.

*Live Demo : https://mini-ecommerce-mauve.vercel.app/

## Highlights

- Product listing from FakeStoreAPI
- Product details page
- Cart with quantity controls and total calculation
- Persistent cart using `localStorage`
- Route-based navigation with React Router v6
- Login flow with protected account routes
- Dashboard, profile, and orders screens
- Search, sorting, filtering, and pagination on products
- Toast feedback for important user actions

## Tech Stack

- React (functional components + hooks)
- Vite
- React Router DOM v6
- Tailwind CSS
- React Icons
- FakeStoreAPI

## Project Structure

```txt
src/
├─ components/
│  ├─ auth/
│  │  └─ ProtectedRoute.jsx
│  ├─ cart/
│  │  └─ CartItem.jsx
│  ├─ layout/
│  │  └─ Header.jsx
│  ├─ product/
│  │  ├─ CategoryFilter.jsx
│  │  └─ ProductCard.jsx
│  └─ ui/
│     ├─ ErrorMessage.jsx
│     ├─ Spinner.jsx
│     └─ Toast.jsx
├─ pages/
│  ├─ CartPage.jsx
│  ├─ DashboardPage.jsx
│  ├─ CheckoutPage.jsx
│  ├─ HomePage.jsx
│  ├─ LoginPage.jsx
│  ├─ OrdersPage.jsx
│  ├─ ProductDetailsPage.jsx
│  ├─ ProductsPage.jsx
│  └─ ProfilePage.jsx
├─ reducers/
│  └─ cartReducer.js
├─ services/
│  └─ api.js
├─ utils/
│  └─ formatCurrency.js
├─ App.jsx
├─ main.jsx
└─ index.css
```

## Routing Map

| Route           | Purpose                                          |
| --------------- | ------------------------------------------------ |
| `/`             | Home page                                        |
| `/products`     | Products list with search/filter/sort/pagination |
| `/products/:id` | Product details                                  |
| `/cart`         | Cart management and order summary                |
| `/checkout`     | Protected checkout and payment form              |
| `/login`        | User login                                       |
| `/dashboard`    | Protected user panel                             |
| `/profile`      | Protected profile page                           |
| `/orders`       | Protected orders page                            |

## State Management

### Global state

- Cart is managed by `useReducer` in `src/App.jsx`
- Reducer lives in `src/reducers/cartReducer.js`
- Actions:
  - `ADD_TO_CART`
  - `INCREASE_QTY`
  - `DECREASE_QTY`
  - `REMOVE_FROM_CART`
  - `CLEAR_CART`

### Local state

Each page handles its own local UI state (loading, errors, filters, form input)
with `useState` and side effects with `useEffect`.

### Persistence

- Cart persisted under key `mini-ecommerce-cart`
- User session persisted under key `mini-ecommerce-user`
- Orders persisted under key `mini-ecommerce-orders`

## API

Base URL:

```txt
https://fakestoreapi.com
```

Used endpoints:

- `GET /products`
- `GET /products/:id`

## Run Locally

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

Lint:

```bash
npm run lint
```

## Documentation for Future Updates

For detailed implementation notes and extension strategy, see:

- `docs/ARCHITECTURE.md`
- `docs/UPDATE_GUIDE.md`

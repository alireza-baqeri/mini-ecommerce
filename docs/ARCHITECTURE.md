# Architecture Notes

This document explains how the application is organized and why core decisions
were made.

## 1) App Shell

`src/App.jsx` is the composition root.
It owns:

- Cart reducer state
- User session state
- Toast state
- Route definitions

This keeps cross-page behavior in one place and avoids hidden side effects.

---

## 2) Data Flow

### Cart flow
1. User action dispatches a cart action from a page/component.
2. `dispatchCart` in `App.jsx` forwards action to `cartReducer`.
3. Reducer returns new cart with recalculated totals.
4. `useEffect` syncs cart into `localStorage`.
5. Header/cart pages re-render with updated totals.

### Product flow
1. `ProductsPage` / `ProductDetailsPage` fetch from service layer in
   `src/services/api.js`.
2. Responses are stored in local component state.
3. Loading/error/empty states are rendered conditionally.

### Auth flow
1. `LoginPage` stores user shape via `onLogin` callback.
2. `App.jsx` persists user into `localStorage`.
3. `ProtectedRoute` gates private pages (`/dashboard`, `/profile`, `/orders`).
4. Logout clears user session.

---

## 3) Folder Responsibilities

- `components/` reusable UI blocks
- `pages/` route-level screens
- `reducers/` pure state transition logic
- `services/` API communication
- `utils/` formatting/helper functions

This separation keeps each file focused and easier to maintain.

---

## 4) Reducer Design

`cartReducer.js` is intentionally pure:

- no async code
- no direct DOM/localStorage access
- deterministic transitions based only on input state + action

Totals are recalculated by `calculateTotals(items)` to keep a single source of
truth for `totalItems` and `totalPrice`.

---

## 5) Styling Strategy

Tailwind classes are used directly in JSX with these conventions:

- layout first (`flex`, `grid`, spacing, width)
- component shape (`rounded`, `border`, `shadow`)
- state styling (`hover:`, `focus:`, `disabled:`)

No custom component library is used, keeping the stack simple.

---

## 6) UX States Covered

- Loading: spinner components
- Error: compact error box component
- Empty: product empty result / empty cart
- Action feedback: toast messages
- Accessibility basics: labels, alt text, focus-visible styles

---

## 7) Known Constraints

Current build is frontend-only.
The following flows are UI-complete but backend-simulated:

- login/session validation
- checkout completion
- order history persistence

These can be replaced by real API integrations later without refactoring the
whole app shell.

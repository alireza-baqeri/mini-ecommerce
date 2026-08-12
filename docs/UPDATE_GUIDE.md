# Update Guide

This guide is a practical checklist for extending the project safely.

## Before You Change Anything

1. Create a branch.
2. Run `npm run lint` and `npm run build` on the current base.
3. Make small, isolated commits per feature.

---

## Common Extension Tasks

## A) Add a new page

1. Create page file under `src/pages/`.
2. Add route in `src/App.jsx`.
3. Add nav link in `src/components/layout/Header.jsx` if needed.
4. Verify navigation on mobile + desktop.

## B) Add a new cart action

1. Add action case in `src/reducers/cartReducer.js`.
2. Dispatch from relevant component/page.
3. Confirm totals remain correct.
4. Add toast message in `dispatchCart` inside `src/App.jsx` if appropriate.

## C) Add new API endpoint

1. Add function in `src/services/api.js`.
2. Keep network and error handling in service/page.
3. Avoid calling `fetch` directly from many components.

## D) Add protected route

1. Wrap route element with `ProtectedRoute` in `src/App.jsx`.
2. Ensure login redirect path works as expected.

---

## Refactor Rules

- Keep reducer pure.
- Keep route pages thin; push reusable UI into `components/`.
- Move duplicate logic into `utils/` or service helpers.
- Prefer one responsibility per file.

---

## Quality Checklist (Run For Every Feature)

- [ ] `npm run lint` passes
- [ ] `npm run build` passes
- [ ] loading/error/empty states still correct
- [ ] responsive behavior checked on small and large widths
- [ ] no console errors in browser
- [ ] localStorage behavior still valid after refresh

---

## Suggested Roadmap

1. Backend auth (Supabase/Firebase)
2. Real checkout + payment intent flow
3. Persisted order history endpoint
4. Unit tests for `cartReducer`
5. E2E tests for cart and auth flows
6. CI pipeline (lint + build)

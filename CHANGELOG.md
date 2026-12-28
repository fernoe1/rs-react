# Decision log — Mini-shop (Task 3)

## 2026-12-28 — State library

- **Did:** Reached the state-library decision; no implementation code written.
- **Options considered:** Redux Toolkit vs Zustand; weighed structure versus boilerplate, selective subscriptions/selectors, immutability, tooling/persistence, testing/reset, and the Task 4 pairing (Redux Toolkit → RTK Query or Zustand → TanStack Query). Reading: docs/state-management.md.
- **Decision & justification:** Zustand — "Because its modern, easier to learn, and I already had experience with it."
- **Concepts explained:** A global store will hold the cart; either library must support components subscribing selectively instead of re-rendering for every unrelated update.
- **TODO:** Decide the store shape and cart item representation.

## 2026-12-28 — Store shape

- **Did:** Recorded the initial Zustand store design; no implementation code written.
- **Options considered:** Store full product copies in cart items versus id + quantity references; considered whether products and cart belong in separate state sections. Reading: docs/state-management.md.
- **Decision & justification:** Cart items will use id + quantity because "it's the most minimal state; all other stuff can be gotten from those two fields." Product data and cart data will be separate store sections because "there's separation of concerns and the code is cleaner."
- **Concepts explained:** Selectors can combine cart ids/quantities with product data for display, totals, and item count instead of copying product fields into the cart.
- **TODO:** Decide whether totals are stored or derived.

## 2026-12-28 — Derived cart values

- **Did:** Recorded that cart totals and item count are derived values.
- **Options considered:** Store derived totals/count in state versus calculate them with selectors; criteria included duplication, synchronization risk, and store simplicity.
- **Decision & justification:** Derive item count and totals with selectors because "this approach prevents duplicate data and keeps the Zustand store simple and clean."
- **Concepts explained:** Selectors read cart state and product data and return derived values, avoiding separately stored values that could become stale.
- **TODO:** Decide cart persistence and theme/store boundaries.

## 2026-12-28 — Cart persistence

- **Did:** Recorded the approach for preserving cart state across reloads.
- **Options considered:** Zustand persist middleware versus a custom hook/store subscription syncing localStorage; criteria included where sync logic lives, rehydration, and testability. Reading: docs/state-management.md.
- **Decision & justification:** Use Zustand persist middleware because "Zustand already has made local-storage syncing, so why not just use it."
- **Concepts explained:** Persistence middleware can rehydrate cart state during store initialization and keep the storage subscription tied to the store.
- **TODO:** Document the Context-versus-store rationale and choose router/testing/E2E approaches.

## 2026-12-28 — Context-versus-store boundaries

- **Did:** Recorded the rationale for separating theme and cart state.
- **Options considered:** Theme in React Context versus Zustand, and cart in Context versus Zustand; criteria included update frequency, selective subscriptions, and complexity. Reading: docs/context-api.md.
- **Decision & justification:** Theme belongs in Context because "Context is simpler and can be used for simple variables." Cart belongs in Zustand because "with Context, every component consuming it re-renders when a value changes, while in Zustand you can fine-tune what you subscribe to and re-render accordingly."
- **Concepts explained:** Context propagates a shared value and does not provide selective subscriptions; Zustand selectors let components subscribe only to the state they use.
- **TODO:** Choose routing and testing approaches.

## 2026-12-28 — Routing

- **Did:** Recorded the routing library choice; no implementation code written.
- **Options considered:** React Router versus TanStack Router versus no router; criteria included setup cost, familiar routing concepts, and what navigation must prove. Reading: docs/router.md.
- **Decision & justification:** React Router — "It is modern and the one I have used and am familiar with."
- **Concepts explained:** Routing can keep cart state outside route components, allowing navigation between views without remounting or losing the persisted store.
- **TODO:** Choose unit-testing and Playwright strategies.

## 2026-12-28 — Unit testing strategy

- **Did:** Recorded the Vitest/RTL test coverage approach.
- **Options considered:** Store/actions/selectors with components and theme Context, components-first with key store tests, or mostly store tests; product API mocked versus real. Reading: docs/README.md → Vitest/RTL links.
- **Decision & justification:** Cover the store/actions/selectors, components, and theme Context because "it provides the most coverage." Mock product API/fetch calls because "they are faster and don't consume resources."
- **Concepts explained:** Unit tests should verify store behavior and selectors directly while RTL verifies user-visible component/context behavior; mocks keep tests isolated from network.
- **TODO:** Choose Playwright journeys, isolation, network handling, and spec organization.

## 2026-12-28 — End-to-end test scope

- **Did:** Recorded the Playwright strategy for key Mini-shop journeys.
- **Options considered:** Cover add/change/remove cart flows, navigation/reload persistence, theme toggle, and cart summary/totals; stubbed API versus real API; clean localStorage versus store reset; inline role locators versus page-object helpers. Reading: docs/README.md → Playwright/Mock APIs.
- **Decision & justification:** Cover add, change, remove, navigation/reload persistence, theme toggle, and cart summary/totals because "they cover everything." Stub API requests with page.route because "the tests are faster, predictable and don't consume resources." Clean localStorage per test because "localStorage from previous runs shouldn't mess with current ones." Use page-object helpers because "code is more modular, and when you change code in the page object model, it gets changed in every test using that model."
- **Concepts explained:** E2E specs should run against the built app and assert user-visible behavior; route stubs make product data deterministic, while clean browser storage prevents state leakage between tests.
- **TODO:** Choose product data source and deployment target, then begin implementation and testing.

## 2026-12-28 — Product source and setup

- **Did:** Recorded product/API and deployment choices plus the working-branch account.
- **Options considered:** FakeStore API versus local products.json; GitHub Pages versus Netlify versus Vercel versus another platform. Reading: docs/TASK.md.
- **Decision & justification:** Use FakeStore API because "it is an already-made API, and I don't have to write fake async for products.json." Deploy with Vercel because "I already have experience with Vercel." Working branch account: fernoe1.
- **Concepts explained:** Product fetching is separate from the cart store: product data may come from an external API while cart items store id + quantity and derive display values.
- **TODO:** Implement the Mini-shop yourself: setup, store, products/cart, summary, Context theme, persistence, unit tests, E2E tests, deployment, and PR.

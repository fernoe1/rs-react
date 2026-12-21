# Decision log — Character Catalog (Task 2)

## 2026-12-21 — Router choice

- **Did:** Recorded the first routing decision; no application feature code changed yet.
- **Options considered:** React Router vs TanStack Router; criteria included nested layouts, dynamic params, search params, data-loading model, learning/bundle cost, and compatibility with later state/query choices; reading: docs/router.md → Getting Started / API Reference and docs/README.md for TanStack Router.
- **Decision & justification:** React Router — "I chose react router because it has all the stuff you listed above, and its easy to learn, and I have had experience with it before."
- **Concepts explained:** A router choice determines the routing API and how route structure and URL state will be expressed.
- **TODO:** Revisit data vs declarative mode for React Router, then plan the URL schema.

## 2026-12-21 — React Router mode

- **Did:** Recorded React Router's data/declarative mode choice; no application feature code changed yet.
- **Options considered:** Data mode with loaders/actions vs declarative mode with component-driven fetching; criteria included app size, loading/error ownership, testability, and separation of routing and data responsibilities; reading: docs/router.md → Getting Started and data-router links.
- **Decision & justification:** Data mode (loaders/actions) — "because it separates routing and data loading responsibilities, so the code is easier to maintain."
- **Concepts explained:** Loaders run as route data-loading functions, while declarative mode leaves fetching inside components or another hook-based layer.
- **TODO:** Choose the URL schema for page, search, and selected detail before adding routes.

## 2026-12-21 — URL state schema

- **Did:** Recorded the URL design for pagination, search, and detail selection; no application feature code changed yet.
- **Options considered:** Query params for all state, nested route params, or route params for detail with search/page in query params; criteria included shareability, back/forward behavior, route nesting, and URL-to-visible-state consistency; reading: docs/router.md → Basic Routing (URL values) and Hooks (useSearchParams, useParams).
- **Decision & justification:** Route param for detail with page/search in query params — "because using this approach urls will be able to be shared, and in future those requests can even be cached, and its back/forward compatible, and route nesting is implementable as well."
- **Concepts explained:** Search params are suited to optional independent state such as page/search, while a detail route param identifies the selected item and can be rendered by an Outlet.
- **TODO:** Sketch the route/component plan, then add the router dependency and first route slice.

## 2026-12-21 — Initial route plan

- **Did:** Recorded the component and route structure for the first implementation slice.
- **Options considered:** The route/component layout was determined by the nested layout and URL-state decisions already logged; no alternative implementation approach was selected for this step.
- **Decision & justification:** Shared Layout route with Outlet; list route for characters with page/search query state; detail child route for character/:id; separate About route; wildcard 404 route. "Add a shared Layout route with Outlet, a list route for paginated/searchable characters, a detail child route for character/:id, an About route, and a wildcard 404 route; keep page/search in query params and detail id in the route param."
- **Concepts explained:** The layout owns shared navigation and renders child routes through Outlet; route params identify detail resources, and search params represent page/search state.
- **TODO:** Add React Router as a dependency and replace the placeholder App with the first small routing shell.

## 2026-12-21 — First routing slice

- **Did:** Added react-router-dom and replaced the placeholder with a shared layout, index route, detail route, About route, and wildcard 404 route.
- **Options considered:** This implementation used the logged React Router data-mode and route-plan choices; no alternative router or route structure was chosen in this step.
- **Decision & justification:** React Router data mode with createBrowserRouter and RouterProvider; the first slice follows the student's route plan and keeps feature code small.
- **Concepts explained:** A data router owns route configuration, Layout renders shared navigation and Outlet, and nested child routes render inside the layout.
- **TODO:** Verify the routing shell, then decide the unit/E2E testing approach before implementing the API-backed list and detail behavior.

## 2026-12-21 — Unit testing strategy

- **Did:** Recorded the unit-testing approach; no test implementation or API feature code changed yet.
- **Options considered:** RTL route/component tests with mocked fetch, RTL route/component tests with MSW, or pure-function tests plus route integration; criteria included routing/pagination/detail confidence, coverage threshold, speed, realism, and existing knowledge; reading: docs/README.md → Vitest / RTL links.
- **Decision & justification:** RTL route/component tests with MSW — "because its a good balance between speed implementation and realistic testing, i also know these two stacks."
- **Concepts explained:** RTL exercises rendered route behavior, while MSW intercepts network requests at the HTTP boundary so components can be tested with realistic responses.
- **TODO:** Choose Playwright E2E scope and structure, then install the test dependency and continue with the API-backed list slice.

## 2026-12-21 — E2E scope and structure

- **Did:** Recorded the Playwright scope and organization decision; no E2E specs or feature code changed yet.
- **Options considered:** Inline selectors, page-object helpers, or a critical smoke subset; criteria included pagination/detail/search/404 journey coverage, maintainability, runtime, selector reuse, and assertions against visible behavior in the built app; reading: docs/README.md → Playwright link.
- **Decision & justification:** Page-object helpers covering pagination, detail open/close, search, and 404 — "because its the choice that has the most clean architecture, you dont have to repeat yourself a lot unlike inline selectors."
- **Concepts explained:** Page objects collect locators and user-visible actions, while specs assert behavior and outcomes rather than implementation details.
- **TODO:** Install MSW, then implement and test the first API-backed character list slice.

## 2026-12-21 — API-backed character list

- **Did:** Added a CharacterPage API function and a data-router loader for paginated, searchable character results.
- **Options considered:** This slice followed the logged data-mode, URL-schema, and route-plan choices; no alternative loading or URL approach was selected.
- **Decision & justification:** The page and search remain in query params, the route loader fetches the API data, and pagination/search controls update the URL.
- **Concepts explained:** Loaders receive the current request URL, so URL search params can define the API query while useSearchParams keeps visible controls synchronized.
- **TODO:** Add loading/error UI and route tests, then implement the detail child and its loader.

## 2026-12-21 — First API-backed unit test

- **Did:** Replaced the placeholder smoke test with an MSW-backed RTL test for the character catalog.
- **Options considered:** This test used the logged MSW/RTL strategy; no alternative network or test approach was introduced.
- **Decision & justification:** The test verifies the route renders and a mocked API character appears, keeping the assertion at the visible UI level.
- **Concepts explained:** MSW intercepts the browser request, and findByRole/findByText wait for the data loader to settle before assertions.
- **TODO:** Run lint/format/build checks, then add loading/error behavior and the detail loader.

## 2026-12-22 — Character detail and minimal styling

- **Did:** Recorded the detail presentation choice before implementing character data and CSS.
- **Options considered:** A compact card beside the list vs a full-width detail section above the list; criteria included readability, list visibility, and mobile responsiveness.
- **Decision & justification:** Compact card beside the list — "because its the most readable option."
- **Concepts explained:** The detail route can keep the list mounted beside it by sharing catalog and detail data in the route view, while CSS controls responsive stacking on smaller screens.
- **TODO:** Add gender/status to the API model, create a detail loader, add minimal styling, and verify the detail route with MSW.

## 2026-12-22 — Character detail and styling implementation

- **Did:** Added gender and status detail fields, detail API loading, a compact beside-list detail card, and minimal CSS using #9cbcba with black.
- **Options considered:** This step followed the logged compact-card presentation choice and the existing MSW/RTL testing strategy.
- **Decision & justification:** The detail route loads both the page and selected character, preserves page/search query state in links, and stacks responsively on small screens.
- **Concepts explained:** Promise.all can load list and detail data together; route navigation preserves search params, and the detail card uses a data label/value layout.
- **TODO:** Run final build, lint, format, and unit checks; expand coverage for search and pagination in later slices.

## 2026-12-22 — Modular character feature structure

- **Did:** Preparing to split the monolithic App implementation into feature components and page modules.
- **Options considered:** Keeping the implementation in App.tsx versus organizing route pages and reusable UI under src/features/character; the request selected the modular structure.
- **Decision & justification:** Components will live under src/features/character with kebab-case module filenames, and src/pages modules will compose those components into routes.
- **Concepts explained:** Feature components own reusable catalog behavior, while page modules connect loaders and route-specific composition.
- **TODO:** Create the feature modules, replace App.tsx with router orchestration, populate page placeholders, and verify behavior.

## 2026-12-22 — Modular structure completed

- **Did:** Split the character UI into feature components, extracted loaders, and made page modules compose the feature UI.
- **Options considered:** This completed the modular structure selected for the refactor; no behavior-changing alternative was chosen.
- **Decision & justification:** App.tsx now primarily configures routes, while character behavior is grouped under src/features/character and page files under src/pages.
- **Concepts explained:** Shared character controls are independent components, and page modules select loader data and assemble the route view.
- **TODO:** Continue with About content, 404 behavior, and expanded routing tests if needed.

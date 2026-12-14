# Decision log — Weather Dashboard (Task 1)

## 2026-12-14 — Initial architecture and saved-location state

- **Did:** Sketched folder responsibilities: `pages/weather.tsx` coordinates layout and connects weather features to the UI; `features/weather/` holds weather-specific components, hooks, state logic, types, and business rules; `ui/` holds reusable feature-independent components; `lib/` holds API communication and shared utilities. Implementation is pending.
- **Options considered:** Use `useState` or `useReducer` for saved locations. Compared how add/remove/refetch updates stay consistent, how per-item loading/success/error is modeled, and how updates can be tested independently. Reading: `docs/hooks.md` → Basic Hooks (`useState`) and Advanced Hooks (`useReducer`).
- **Decision & justification:** Chose `useReducer` — “saved locations might be used in multiple components and have their own loading, success, and error lifecycle.”
- **Concepts explained:** Folder responsibilities should reflect ownership of page composition, weather-specific behavior, shared presentation, and shared services.
- **TODO:** Define persisted-data validation and storage-failure behavior before implementing persistence.

## 2026-12-14 — Effect request cleanup

- **Did:** Chose a cleanup approach for search and per-location refetch effects; implementation is pending.
- **Options considered:** Abort in-flight requests or let them finish and ignore stale results. Compared API cancellation support, stale UI updates, unmount cleanup, and duplicate requests. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Decision & justification:** Chose to abort requests — “search requests can become outdated quickly or the user might change his search, so we should be able to cancel in-flight request when appropiate, also it avoids unnecessary network work when the api supports cancellation.”
- **Concepts explained:** An effect cleanup can cancel supported requests or prevent stale results from being applied.
- **TODO:** Implement cleanup for both search and per-location refetch.

## 2026-12-14 — Weather data source

- **Did:** Selected Open-Meteo for weather and forecast data; implementation is pending.
- **Options considered:** Open-Meteo, another key-free public API, or a small local mock. Compared data coverage, setup, and support for request cancellation. Reading: `docs/TASK.md` → Feature 3 and FAQ.
- **Decision & justification:** Chose Open-Meteo — “it provied broad global coverage, current conditions and forecasts without an api key, it also has a lot of parameters and configuration, its standard http endpoints work with abortcontroller through fetch.”
- **Concepts explained:** `fetch` requests can use `AbortController` signals for cancellation when the effect cleans up.
- **TODO:** Implement the geocoding and forecast request flow and map the selected response fields in the API layer.

## 2026-12-14 — Weather request flow and data scope

- **Did:** Mapped city search to Open-Meteo geocoding, then forecast lookup using the returned coordinates. Proposed keeping unit conversion in utilities rather than API or UI code.
- **Options considered:** For weather fields, keep the full list, start with a core set and add more if time allows, or specify another set. Compared the current-weather requirement with API/UI/testing effort and the deadline. Reading: `docs/TASK.md` → Features 2–3.
- **Decision & justification:** Start with a core set and add fields only if time allows; current temperature is enough to meet the initial scope because “Theres no information about how much fields or what information we should get, even just the current temperature is enough.”
- **Concepts explained:** City-name lookup and forecast lookup are separate API steps; coordinates connect them.
- **TODO:** Implement the geocoding and forecast calls, starting with current temperature; add other listed fields only if time permits.

## 2026-12-14 — Local-storage hook boundary

- **Did:** Chose a generic key/value boundary for `useLocalStorage`; implementation is pending.
- **Options considered:** A generic storage hook or a saved-locations-specific hook that also validates/parses weather data. Compared reuse with keeping domain validation and tests clear. Reading: `docs/hooks.md` → Custom Hooks.
- **Decision & justification:** Chose a generic hook — “it keeps reusable storage mechanics separate from weather-specific validation rules, its called useLocalStorage not useLocalStorageForSavedLocation.”
- **Concepts explained:** A custom hook can encapsulate reusable stateful storage mechanics while callers retain domain-specific rules.
- **TODO:** Define how the app validates persisted saved-location data and handles storage read/write failures.

## 2026-12-14 — Error Boundary design

- **Did:** Chose to place the Error Boundary around weather content, with a friendly fallback and a button that resets the boundary. Planned a development-only test trigger. Implementation is pending.
- **Options considered:** Place the boundary around the whole dashboard, around weather content only, or choose another subtree. Compared isolation, recovery, and how the trigger demonstrates the fallback. Reading: `docs/README.md` → Error Boundary link.
- **Decision & justification:** Chose weather-content-only — “since error boundary only covers weather content, other parts of the application remains functional, the fallback will show a friendly error message with a try again button. a dev only test error boundary button will intentionally trigger a rendering error so we can verify the fallback appears and recovery works.”
- **Concepts explained:** The fallback can reset the boundary after a descendant render error; logging should include React's component stack alongside the error.
- **TODO:** Decide which details are available to log at the boundary, and distinguish render-error recovery from retrying a failed weather request.

## 2026-12-14 — Testing strategy

- **Did:** Planned tests for city search, weather fetching, saved-location reducer, persistence, request handling, Error Boundary, unit conversion, and shared UI. Chose Vitest fetch mocks and localStorage mocks; implementation is pending.
- **Options considered:** Test user-visible behavior and focused update logic versus implementation details; mock the network with Vitest fetch mocks or MSW. Compared test isolation, coverage targets, and time. Reading: `docs/README.md` → Vitest / RTL links.
- **Decision & justification:** Prioritize user-visible behavior and use Vitest fetch mocks — “user-visible behavior is prioritized by testing every component the user interacts rather than internal implementation details, we use vitest to fetch mocks and localstorage mocks to keep tests independent and prevent real api requests, as for coverage we aim for 80% coverage, as for time we start with high-priority tests.”
- **Concepts explained:** Tests should focus on user-observable behavior while pure update logic can be tested independently; all network calls in tests must be mocked.
- **TODO:** Prioritize the highest-value tests first and meet the task’s coverage thresholds.

## 2026-12-14 — Unit-conversion boundary

- **Did:** Chose shared utility functions for unit conversion; implementation is pending.
- **Options considered:** Put conversion in the API layer, weather-feature logic, or shared utilities. Compared separation of concerns and reuse. Reading: `docs/TASK.md` → Feature 2.
- **Decision & justification:** Chose shared utility functions — “api layer or component layer should never concern itself about unit conversion logic (utils logic).”
- **Concepts explained:** Keeping conversion in a utility separates it from API transport and UI presentation.
- **TODO:** Add focused tests for conversion behavior as the unit requirements are implemented.

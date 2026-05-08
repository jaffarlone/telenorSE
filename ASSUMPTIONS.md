# Assumptions & Decisions

## Test Implementation

### 1. Navigation — "Handla" and "Bredband"
- **Assumption:** "Handla" is a top-level navigation link on telenor.se that either
  navigates to a new page or reveals a sub-menu containing "Bredband".
- **Handling:** The Page Object uses broad locators (`nav a`, `header a`, `[class*="nav"] a`)
  to survive minor DOM changes. Both single-page navigation (sub-menu) and
  full-page navigation are handled via `waitForLoadState('domcontentloaded')`.

### 2. Address Input
- **Assumption:** The Bredband page has a text input field for address lookup with
  autocomplete suggestions. The user types an address and selects the first suggestion.
- **Assumption:** "Kungsgatan 103, Uppsala" is a valid Swedish address that returns
  at least one broadband product from Telenor's coverage area.
- **Handling:** Multiple input selectors tried (`placeholder*="adress"`, `aria-label*="adress"`,
  `name*="address"`, `type="search"`). First autocomplete suggestion is always selected.

### 3. `featured-product-grid` selector
- **Assumption:** The product grid after address entry uses a custom element or element
  with class/id containing `featured-product-grid`. The test also checks for fallback
  selectors (`product-grid`, `product-list`, `bredband-products`) in case the exact
  class name differs from the spec.
- **Handling:** Locator tries both the exact name as a custom HTML element
  (`featured-product-grid`) and as a class/id attribute pattern.

### 4. "Not empty" definition
- **Assumption:** "Not empty" means the grid element is visible AND contains at least
  one child product card element.
- **Handling:** Both `isVisible()` and `count() > 0` are asserted.

### 5. Cookie consent
- **Assumption:** Telenor.se shows a GDPR cookie consent banner on first visit that
  must be dismissed before interaction. The banner uses Swedish text ("Acceptera alla").
- **Handling:** `dismissCookieBanner()` tries multiple selectors and fails gracefully
  if no banner appears (e.g. on re-runs in the same session).

### 6. Dynamic rendering delay
- **Assumption:** After selecting an address, product cards are rendered dynamically
  (JavaScript fetch + render). A `waitForTimeout(2000)` is added as a buffer.
- **Better alternative:** If a loading spinner is present, `waitForSelector` on its
  disappearance would be more reliable. This can be improved once the actual DOM is inspected.

---

## CI/CD

### 7. Test matrix — Chromium and Firefox
- Both browsers run in parallel jobs. Results are merged before Allure report generation.
- Safari/WebKit is excluded because it requires macOS runners (more expensive).
  Can be added with `runs-on: macos-latest`.

### 8. Allure on GitHub Pages — main branch only
- The GitHub Pages deployment only runs on pushes to `main`.
- All other branches (PRs, feature branches) produce a downloadable artifact instead.
- **Reason:** Pages is a single deployment — deploying from every branch would
  overwrite each other.

### 9. Allure history
- Previous run history is fetched from the `gh-pages` branch and injected into the
  new report so trends are preserved across runs.

### 10. `continue-on-error: true` on test step
- Tests are run with `continue-on-error: true` so that even if tests fail, the
  Allure report is still generated and deployed.

---

## Git Branching Strategy

### Branch model used: **GitHub Flow** (simplified Git Flow)

```
main            ← production-ready, protected, deploys Allure to Pages
  └── develop   ← integration branch, CI runs but no Pages deploy
        ├── feature/address-lookup-test
        ├── feature/navigation-tests
        ├── fix/cookie-banner-selector
        └── chore/add-allure-reporter
```

### Rules
| Branch pattern | CI runs | Allure artifact | Pages deploy |
|---|---|---|---|
| `main` | ✅ | ✅ | ✅ |
| `develop` | ✅ | ✅ | ❌ |
| `feature/**` | ✅ | ✅ | ❌ |
| `fix/**` | ✅ | ✅ | ❌ |

### Workflow for a new test
```bash
git checkout develop
git pull origin develop
git checkout -b feature/address-lookup-test
# write tests
git add .
git commit -m "feat: add address lookup E2E test for Bredband page"
git push origin feature/address-lookup-test
# open PR → develop
# after review: merge to develop
# after QA: merge develop → main → triggers Pages deploy
```

### Commit conventions (Conventional Commits)
- `feat:` new test or feature
- `fix:` selector or assertion fix
- `chore:` config, CI, tooling
- `docs:` README, ASSUMPTIONS
- `refactor:` page object improvements

---

## What to improve with DOM access

These assumptions would be confirmed and hardened with direct browser inspection:

1. Exact selector for `featured-product-grid` element
2. Whether "Handla" opens a dropdown or navigates to a new URL
3. Whether the address input has a specific `data-testid` attribute
4. Exact loading indicator to `waitFor` instead of `waitForTimeout`

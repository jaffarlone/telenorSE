# Telenor.se E2E Test Suite

Playwright end-to-end tests for the Telenor broadband address lookup workflow.

## Workflow under test
1. Navigate to `telenor.se`
2. Click **Handla**
3. Click **Bredband**
4. Enter address: `Kungsgatan 103, Uppsala`
5. Verify `featured-product-grid` is **not empty**

---

## Quick start

```bash
git clone https://github.com/YOUR_USERNAME/telenor-se-e2e.git
cd telenor-se-e2e
npm install
npx playwright install --with-deps
npm test
```

## Run options

```bash
npm test                  # headless, all browsers
npm run test:headed       # watch the browser
npm run test:debug        # step-through debugger
npm run allure:generate   # build Allure HTML report
npm run allure:serve      # open Allure report in browser
npm run clean             # wipe all reports
```

## Run a specific test
```bash
npx playwright test --grep "featured-product-grid"
npx playwright test --project=chromium
```

---

## Project structure

```
telenor-se-e2e/
├── tests/
│   └── telenor-bredband.spec.js   # all test suites
├── utils/
│   ├── TelenorPage.js             # Page Object Model
│   └── helpers.js                 # cookie banner, safeGoto
├── .github/
│   └── workflows/
│       └── telenor-e2e.yml        # CI + Allure Pages deploy
├── playwright.config.js
├── ASSUMPTIONS.md                 # all assumptions documented
└── README.md
```

---

## CI/CD & Allure Reports

- Tests run on **every push and PR** to `main`, `develop`, and `feature/**`
- Allure report is **deployed to GitHub Pages** on every merge to `main`
- Downloadable artifact available on **all branches** (including PRs)

### Enable GitHub Pages
1. Go to your repo → **Settings → Pages**
2. Source: **Deploy from a branch**
3. Branch: `gh-pages` / `/ (root)`
4. Click **Save**

After the first `main` push, your report will be at:
`https://YOUR_USERNAME.github.io/telenor-se-e2e/`

### Add GitHub Actions permissions
Go to **Settings → Actions → General → Workflow permissions**
→ Select **Read and write permissions** → Save

---

## Branching strategy

See [ASSUMPTIONS.md](./ASSUMPTIONS.md) for the full branching strategy.

```bash
# Start a new feature
git checkout develop
git pull origin develop
git checkout -b feature/my-new-test
# ... make changes ...
git commit -m "feat: add new test"
git push origin feature/my-new-test
# Open PR → develop → review → merge
# When ready: merge develop → main
```

---

## Allure report locally

```bash
npm run allure:generate   # generates allure-report/
npm run allure:serve      # opens at http://localhost:PORT
```

# Automation Exercise — Selenium E2E Project

A student-friendly End-to-End automation project for https://www.automationexercise.com/ using JavaScript, Selenium WebDriver, Mocha, Node.js assertions and Page Object Model.

## Requirements

- Windows 11
- Node.js LTS (18+ recommended)
- npm
- VS Code
- Google Chrome, Mozilla Firefox and/or Microsoft Edge

Selenium 4.6+ includes Selenium Manager, which can resolve compatible browser drivers automatically in typical installations. Keep browsers updated and allow the first run to access the internet so Selenium Manager can download a driver if needed.

## Installation

```powershell
cd path\to\automation-exercise-e2e
npm install
```

## Configure an existing account

Valid login and checkout tests require an account on the practice site. Set credentials in PowerShell for the current terminal session:

```powershell
$env:TEST_USER_EMAIL="your-test-account@example.com"
$env:TEST_USER_PASSWORD="your-password"
```

Do not commit real credentials to Git. The registration test creates a unique account using a timestamped email and attempts to delete it at the end.

## Run tests

```powershell
# Default browser is Chrome
npm test

# Browser-specific runs
npm test -- --browser=chrome
npm test -- --browser=firefox
npm test -- --browser=edge

# Equivalent shortcuts
npm run test:chrome
npm run test:firefox
npm run test:edge

# Individual modules
npx mocha --timeout 60000 tests/authentication.test.js
npx mocha --timeout 60000 tests/products.test.js
npx mocha --timeout 60000 tests/cart.test.js
npx mocha --timeout 90000 tests/checkout.test.js

# Headless run
$env:HEADLESS="true"
npm test -- --browser=chrome
```

You can also set `$env:BROWSER="firefox"` before `npm test`.

## Folder structure

```text
automation-exercise-e2e/
├── scripts/
│   └── run-tests.js
├── config/
│   └── browserConfig.js
├── pages/
│   ├── BasePage.js
│   ├── LoginPage.js
│   ├── SignupPage.js
│   ├── ProductsPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/
│   ├── authentication.test.js
│   ├── products.test.js
│   ├── cart.test.js
│   └── checkout.test.js
├── utils/
│   ├── testData.js
│   └── testLifecycle.js
├── reports/
│   ├── logs/
│   └── screenshots/
├── package.json
└── README.md
```

## Evidence and reporting

Mocha prints test outcomes to the terminal. When a test fails, `utils/testLifecycle.js` saves a PNG screenshot in `reports/screenshots/`. Save terminal output separately when submitting:

```powershell
npm test 2>&1 | Tee-Object -FilePath reports\logs\chrome-run.txt
```

Run each browser separately and preserve each output file. Do not mark tests as passed in an academic report until they have actually run successfully.

## Test modules

- Authentication: registration, invalid login, optional valid login/logout.
- Products: product listing, search, product detail, category and brand listing.
- Cart: add one product, add multiple products, remove a product.
- Checkout: login, add product, checkout, payment and order confirmation.

## Known limitations / manual checks

- The website is a shared public practice environment. Data and page behavior may change.
- Checkout tests create a practice order. Use only the site's test payment form and do not enter real payment information.
- Valid login and checkout tests are skipped unless `TEST_USER_EMAIL` and `TEST_USER_PASSWORD` are supplied.
- Product names, prices, selectors and page structure can change. If a selector fails, inspect the live DOM in browser DevTools before changing it.
- A web text snapshot can confirm visible labels and page links but cannot validate every live DOM selector. The first local execution is required to validate the selectors in your browser.
- Invoice download is detected as an optional control; download behavior should be verified manually if it is part of the assignment.
- No execution results are claimed by this project template.

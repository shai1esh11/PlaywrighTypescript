# Playwright TypeScript Automation Framework

A scalable and maintainable **UI automation framework** built using **Playwright with TypeScript** for end-to-end testing of web applications.

The framework follows the **Page Object Model (POM)** design pattern and supports cross-browser execution, reusable fixtures, tagging, parallel execution, HTML reporting, and CI/CD integration.

---

## 🚀 Tech Stack

| Technology        | Purpose                  |
| ----------------- | ------------------------ |
| Playwright        | Web UI Automation        |
| TypeScript        | Programming Language     |
| Node.js           | Runtime Environment      |
| npm               | Package Management       |
| Playwright Test   | Test Runner              |
| Page Object Model | Framework Design Pattern |
| Git               | Version Control          |
| GitHub Actions    | CI/CD                    |
| HTML Reporter     | Test Reporting           |

---

## 📌 Project Overview

This framework was developed for automating functional and regression test scenarios for an enterprise web-based application.

The automation framework provides:

* End-to-end UI automation
* Page Object Model implementation
* Reusable page classes
* Centralized Playwright configuration
* Cross-browser testing
* Parallel test execution
* Smoke test execution
* HTML reports
* Screenshots and traces on failures
* Environment/configuration support
* CI/CD execution using GitHub Actions

---

## 📂 Project Structure

```text
playwright-typescript-framework/
│
├── tests/
│   ├── smoke/
│   │   └── login.spec.ts
│   │
│   └── regression/
│       └── createAWB.spec.ts
│
├── src/
│   ├── modules/
│   │   ├── LoginPage.ts
│   │   └── CreateAWB.ts
│   │
│   ├── fixtures/
│   │   └── testFixtures.ts
│   │
│   └── utils/
│       └── testData.ts
│
├── test-data/
│   └── testData.json
│
├── playwright.config.ts
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

---

## 🏗️ Framework Architecture

```text
                    ┌─────────────────────┐
                    │    Test Specs       │
                    │   *.spec.ts         │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │    Page Objects     │
                    │   LoginPage.ts      │
                    │   CreateAWB.ts      │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Playwright Actions  │
                    │ click / fill /      │
                    │ locator / navigate  │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │     Web App         │
                    └─────────────────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Reports / Artifacts │
                    │ HTML / Screenshot   │
                    │ Trace / Video       │
                    └─────────────────────┘
```

---

# ⚙️ Prerequisites

Install the following software:

* Node.js
* npm
* VS Code
* Git

Verify Node.js installation:

```bash
node --version
```

Verify npm:

```bash
npm --version
```

---

# 🔧 Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project:

```bash
cd playwright-typescript-framework
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

# ▶️ Running Tests

## Run all tests

```bash
npx playwright test
```

---

## Run tests in headed mode

```bash
npx playwright test --headed
```

---

## Run a specific test

```bash
npx playwright test tests/smoke/login.spec.ts
```

---

## Run tests using a specific browser

### Chromium

```bash
npx playwright test --project=chromium
```

### Firefox

```bash
npx playwright test --project=firefox
```

### WebKit

```bash
npx playwright test --project=webkit
```

---

# 🔥 Smoke Test Execution

Smoke tests can be executed separately to validate the critical functionality of the application.

```bash
npx playwright test tests/smoke
```

Or using the npm script:

```bash
npm run smoke
```

Example `package.json` script:

```json
{
  "scripts": {
    "test": "playwright test",
    "smoke": "playwright test tests/smoke",
    "report": "playwright show-report"
  }
}
```

---

# 🧪 Test Example

Example login test:

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/modules/LoginPage';

test('Verify user login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        'username',
        'password'
    );

    await expect(page).toHaveTitle(/Dashboard/);
});
```

---

# 📄 Page Object Model

The framework uses **Page Object Model (POM)** to separate test logic from application locators and page actions.

Example:

```typescript
import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.username = page.getByRole('textbox', {
            name: 'Username'
        });

        this.password = page.getByRole('textbox', {
            name: 'Password'
        });

        this.loginButton = page.getByRole('button', {
            name: 'Login'
        });
    }

    async navigateToLoginPage() {
        await this.page.goto(process.env.BASE_URL!);
    }

    async login(username: string, password: string) {

        await this.username.fill(username);

        await this.password.fill(password);

        await this.loginButton.click();
    }
}
```

### Benefits of POM

* Reduces code duplication
* Improves maintainability
* Centralizes locators
* Makes tests easier to read
* Simplifies application changes
* Promotes reusable methods

---

# 🧩 Fixtures

Reusable fixtures can be created for commonly required pages and test setup.

Example:

```typescript
import {
    test as base
} from '@playwright/test';

import { LoginPage } from '../modules/LoginPage';
import { CreateAWB } from '../modules/CreateAWB';

type Fixtures = {
    loginPage: LoginPage;
    createAWB: CreateAWB;
};

export const test = base.extend<Fixtures>({

    loginPage: async ({ page }, use) => {

        await use(new LoginPage(page));

    },

    createAWB: async ({ page }, use) => {

        await use(new CreateAWB(page));

    }

});
```

This allows tests to directly use reusable page objects.

---

# ⚙️ Playwright Configuration

The main configuration is maintained in:

```text
playwright.config.ts
```

Example:

```typescript
import {
    defineConfig,
    devices
} from '@playwright/test';

export default defineConfig({

    testDir: './tests',

    fullyParallel: true,

    forbidOnly: !!process.env.CI,

    retries: process.env.CI ? 2 : 0,

    workers: process.env.CI ? 1 : undefined,

    reporter: [
        ['html', {
            outputFolder: 'playwright-report',
            open: 'never'
        }]
    ],

    use: {

        baseURL: process.env.BASE_URL,

        trace: 'on-first-retry',

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        headless: true
    },

    projects: [

        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome']
            }
        },

        {
            name: 'firefox',
            use: {
                ...devices['Desktop Firefox']
            }
        },

        {
            name: 'webkit',
            use: {
                ...devices['Desktop Safari']
            }
        }
    ]
});
```

---

# 🌐 Environment Configuration

Environment-specific values should not be hardcoded inside test cases.

Example:

```text
.env
```

```env
BASE_URL=https://your-application-url
USERNAME=testuser
PASSWORD=testpassword
```

Environment variables can then be accessed using:

```typescript
process.env.BASE_URL
```

Sensitive credentials should **never be committed to GitHub**.

Add the following to `.gitignore`:

```text
.env
node_modules/
playwright-report/
test-results/
```

---

# 🌍 Cross-Browser Testing

The framework supports:

* Chromium
* Firefox
* WebKit

Run all browsers:

```bash
npx playwright test
```

Run Chromium only:

```bash
npx playwright test --project=chromium
```

---

# ⚡ Parallel Execution

Playwright supports parallel execution to reduce overall test execution time.

Configured using:

```typescript
fullyParallel: true
```

Workers can also be configured:

```typescript
workers: 2
```

Parallel execution is particularly useful when running large regression suites.

---

# 🏷️ Test Organization

Tests can be organized based on functionality:

```text
tests/
│
├── smoke/
│   ├── login.spec.ts
│   └── dashboard.spec.ts
│
├── regression/
│   ├── createAWB.spec.ts
│   ├── updateAWB.spec.ts
│   └── searchAWB.spec.ts
│
└── e2e/
    └── cargoWorkflow.spec.ts
```

---

# 📊 Test Reports

After execution, Playwright generates an HTML report.

Open the report:

```bash
npx playwright show-report
```

The report provides:

* Test execution status
* Passed tests
* Failed tests
* Test duration
* Error details
* Screenshots
* Traces
* Test steps

---

# 📸 Failure Evidence

The framework captures failure evidence to simplify debugging.

Configured options include:

```typescript
screenshot: 'only-on-failure'
```

```typescript
video: 'retain-on-failure'
```

```typescript
trace: 'on-first-retry'
```

This helps investigate failures that occur locally or in CI/CD.

---

# 🔄 CI/CD Integration

The framework can be integrated with **GitHub Actions** for automated execution.

Example workflow:

```text
.github/
└── workflows/
    └── playwright.yml
```

Example:

```yaml
name: Playwright Automation

on:

  workflow_dispatch:

  schedule:
    - cron: '30 4 * * *'

jobs:

  test:

    runs-on: windows-latest

    steps:

      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install Dependencies
        run: npm ci

      - name: Install Playwright Browsers
        run: npx playwright install

      - name: Run Smoke Tests
        run: npm run smoke

      - name: Upload Playwright Report
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: playwright-report/
```

---

# ⏰ Scheduled Execution

The CI/CD pipeline can execute smoke tests automatically using a scheduled GitHub Actions workflow.

Example:

```yaml
schedule:
  - cron: '30 4 * * *'
```

GitHub Actions uses **UTC**, so the schedule should be converted accordingly when execution is required at a specific IST time.

---

# 🛠️ Debugging

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run in debug mode:

```bash
npx playwright test --debug
```

Run a specific test:

```bash
npx playwright test tests/smoke/login.spec.ts
```

View the HTML report:

```bash
npx playwright show-report
```

---

# 🧹 Code Quality Guidelines

Follow these practices when adding new tests:

1. Use Page Object Model.
2. Avoid hardcoded credentials.
3. Use stable locators.
4. Prefer `getByRole`, `getByLabel`, and `getByTestId`.
5. Avoid unnecessary hard waits.
6. Keep test cases independent.
7. Create reusable page methods.
8. Keep test data separate from test logic.
9. Add meaningful test names.
10. Capture sufficient failure evidence.
11. Run smoke tests before regression tests.
12. Ensure tests can run locally and in CI.

---

# 🎯 Locator Strategy

Preferred locator order:

```text
1. getByRole()
2. getByLabel()
3. getByPlaceholder()
4. getByText()
5. getByTestId()
6. CSS/XPath when required
```

Example:

```typescript
page.getByRole('button', { name: 'Login' });
```

Instead of:

```typescript
page.locator('//button[@id="login"]');
```

Stable and user-facing locators are preferred because they are generally less brittle.

---

# 🚦 Test Execution Flow

```text
Developer
    │
    ▼
Write Test Case
    │
    ▼
Page Object
    │
    ▼
Playwright Test Runner
    │
    ▼
Browser
    │
    ├── Chromium
    ├── Firefox
    └── WebKit
    │
    ▼
Assertions
    │
    ▼
Test Result
    │
    ├── Pass
    └── Fail
          │
          ├── Screenshot
          ├── Video
          └── Trace
    │
    ▼
HTML Report
    │
    ▼
CI/CD Artifact
```

---

# 📈 Framework Benefits

### Maintainability

Page Object Model keeps locators and page actions separate from test cases.

### Scalability

New modules and test cases can be added without modifying existing tests.

### Reusability

Common actions are implemented once and reused across multiple tests.

### Reliability

Playwright's auto-waiting and built-in synchronization reduce unnecessary explicit waits.

### Faster Execution

Parallel execution allows multiple tests to run simultaneously.

### Cross-Browser Coverage

Tests can be executed against Chromium, Firefox, and WebKit.

### CI/CD Ready

The framework can be integrated with GitHub Actions and other CI/CD platforms.

---

# 🔐 Security

Do not commit:

```text
.env
Passwords
API keys
Access tokens
Client credentials
Production credentials
```

Use GitHub Actions Secrets or environment variables for sensitive information.

---

# 📝 Future Enhancements

The framework can be extended with:

* API automation using Playwright APIRequest
* Database validation
* Allure reporting
* Excel/JSON test data management
* Environment-based configuration
* Docker execution
* Slack/Teams notifications
* Advanced GitHub Actions pipelines
* Automatic defect creation
* Test result dashboards
* Accessibility testing

---

# 👨‍💻 Author

**Shailesh Patil**

QA Automation Engineer | SDET

### Core Skills

* Playwright
* TypeScript
* Selenium
* Java
* REST Assured
* Cucumber
* TestNG
* Jenkins
* GitHub Actions
* Azure DevOps
* MySQL

---

## ⭐ Conclusion

This framework provides a structured approach to building reliable and scalable automated tests using **Playwright and TypeScript**.

It follows industry-standard automation practices such as **Page Object Model, reusable fixtures, cross-browser testing, parallel execution, failure diagnostics, reporting, and CI/CD integration**.

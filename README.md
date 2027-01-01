# 🧪 Test Automation in Practice: e2e 2027

A TypeScript-based [e2e](https://github.com/e2e-inc/e2e) suite for validating the current gateway-first application stack powered by awesome-localstack.

It is the counterpart of [playwright-2027](https://github.com/slawekradzyminski/playwright-2027): the same application and the same 11 scenarios, written for the `e2e` framework. Playwright is not installed, not even as a browser driver.

This setup was last verified on January 1, 2027 with Node.js 24 LTS and
e2e 0.27.0-beta.2.

## 📌 Pinned beta

`e2e` 0.27 is the first version whose web engine drives the browser directly over the Chrome DevTools Protocol. The stable 0.26 line still depends on `playwright-core`, so this project pins exact beta versions:

| Package | Version | Role |
| --- | --- | --- |
| `e2e` | `0.27.0-beta.2` | Test runner, assertions and the `request` fixture |
| `@e2e-dev/web` | `0.18.0-beta.2` | Web engine, which also installs the browser |

Both bring in `@e2e-dev/core` and `@e2e-dev/dom` at matching beta versions. Upgrade the two packages together, because each beta of the web engine accepts only its own version of `e2e`.

To confirm that Playwright is absent:

```bash
npm ls playwright playwright-core
# └── (empty)
```

### Moving to stable

Wait until the `latest` tag reaches 0.27.0 or newer. Until then `npx e2e upgrade` without a version would go back to 0.26, which brings Playwright back.

```bash
npm view e2e dist-tags          # wait for latest >= 0.27.0
npx e2e upgrade --dry-run       # check the planned versions
npx e2e upgrade                 # updates e2e and @e2e-dev/web together
npm ls playwright playwright-core
npm run typecheck
npm test
```

Then read the [release notes](https://github.com/e2e-inc/e2e/releases), remove the `e2e` and `@e2e-dev/*` entries from `ignore` in `.github/dependabot.yml`, and update this section.

## 🔧 Features

- **API Testing**: Validates the sign-in endpoint, including successful logins and error handling.
- **UI Testing**: Ensures the login interface behaves correctly, covering form validations and navigation.
- **TypeScript Support**: Dedicated types in the `/types` folder.
- **Configurable Environment**: Tests can target either the shared training URL or a local awesome-localstack Docker setup.
- **No model needed**: All tests use locators and assertions. They make no AI calls and need no API key.

## 🗂️ Project Structure

```
.
├── .github/
│   ├── workflows/e2e.yml           # CI against the lightweight local stack
│   └── dependabot.yml              # Weekly grouped dependency updates
├── tests/
│   ├── api/
│   │   └── login.api.spec.ts       # API tests for /api/v1/users/signin endpoint
│   └── ui/
│       └── login.ui.spec.ts        # UI tests for the login page
├── types/
│   └── auth.ts                     # TypeScript interfaces for authentication
├── .nvmrc                          # Course Node.js major version
├── e2e.config.ts                   # e2e configuration
├── test-config.ts                  # .env-backed test configuration
├── .env.example                    # Safe configuration template
├── package.json                    # Project metadata and dependencies
└── ...
```

## 🚀 Getting Started

### Prerequisites

- Node.js 24 LTS, version 24.8 or newer
- Docker (only when using the local application stack)

If you use nvm, select the repository's declared Node.js version with `nvm use`.

### Setup

1. **Clone the Repository**

```bash
git clone https://github.com/slawekradzyminski/e2e-2027
cd e2e-2027
```

2. **Install Dependencies**

```bash
npm ci
npx e2e-web install chromium
```

The second command is optional: the first test run downloads a missing browser.

3. **Configure the application URL and credentials**

```bash
cp .env.example .env
```

The template targets the shared AI Testers application, so Docker is not required. For local Docker execution, change one line in `.env`:

```dotenv
APP_BASE_URL=http://localhost:8081
```

`.env` is ignored by git. Without it, the tests use `http://localhost:8081` and the default training account.

To start the local application:

```bash
git clone https://github.com/slawekradzyminski/awesome-localstack
cd awesome-localstack
docker compose -f lightweight-docker-compose.yml up -d
```

4. **Run Tests**

```bash
npm test                                          # all tests
npm run test:api                                  # API tests
npm run test:ui                                   # UI tests
npx e2e run tests/ui/login.ui.spec.ts --headed    # one file in a visible browser
npm run typecheck                                 # type check only
```

Reports, and traces of failed tests, are written to `.e2e/`.

## ⚙️ Configuration

The `e2e.config.ts` file is configured to:

- Run tests in parallel for faster execution
- Use Chromium
- Resolve paths such as `/login` against `APP_BASE_URL`
- Use list reporter for test output
- Retry failed tests on CI (up to 2 retries)

By default, e2e also uses a single worker and rejects `test.only` on CI, and keeps a trace when a test fails.

API tests share the web target with the UI tests, so they open a browser context too.

## 🧪 Test Details

### API Tests (`tests/api/login.api.spec.ts`)

- **Successful Authentication (200)**: Valid credentials return a JWT token and complete user information
- **Validation Errors (400)**: Empty username, short username, and short password return appropriate error messages
- **Authentication Errors (422)**: Invalid credentials return an error message

### UI Tests (`tests/ui/login.ui.spec.ts`)

- **Successful Login**: Valid credentials redirect the user away from the login page
- **Form Validation**: Empty password and invalid credentials keep the user on the login page
- **Navigation**: Clicking on "Register" buttons or links navigates to the registration page
- **Input Validation**: Short username validation prevents form submission

## 🔁 Coming from Playwright

| playwright-2027 | e2e-2027 |
| --- | --- |
| `import { test, expect } from '@playwright/test'` | `import { test } from '@e2e-dev/web'` and `import { expect } from 'e2e'` |
| `{ page }` | `{ screen }` |
| `page.goto('/login')` | `screen.navigate('/login')` |
| `getByRole('textbox', { name: 'Username' })` | `getByRole('textbox', 'Username')` |
| `request.post(url, { data })` | `request.post(url, { json })` |
| `response.status()` | `response.status` |
| `projects` and `use.baseURL` | `targets` and `web({ app: { url } })` |

A string name in e2e matches the whole accessible name, while Playwright matches a substring by default. See the full [migration guide](https://e2e.com/docs/migrate/playwright).

## 📊 Telemetry

The e2e CLI sends anonymous usage data by default. To opt out, run `npx e2e telemetry disable` or set `E2E_TELEMETRY_DISABLED=1`. CI sets the variable. See [what is sent](https://e2e.com/docs/telemetry).

## 📝 License

This project is licensed under the ISC License.

# Playwright UI Automation Framework

## 1. Overview

This project is a Playwright-based UI automation framework created to satisfy the exercise requirements from QE-1 → QE-4.  
The automated tests cover the full UI workflow on the Conduit demo website, including:

- Creating a new user account (QE-1)
- Logging in with valid credentials (QE-1)
- Creating a new article (QE-2)
- Posting a comment (QE-3)
- Deleting a comment (QE-4)

The framework applies Page Object Model (POM), Playwright fixtures, reusable components, and structured test design to ensure readability and maintainability.

---

## 2. Features

### UI Automation

- User signup
- User login
- Create a new article
- Post a comment
- Delete a comment

---

## 3. Installation

Install dependencies:

```bash
npm install
```

## Install Playwright browsers

```bash
npx playwright install
```

---

## 4. Environment Setup

Create a `.env` file in the project root:

```ini
BASE_URL = https://conduit.bondaracademy.com

LOGIN_EMAIL=your_email
LOGIN_PASSWORD=your_password
LOGIN_USERNAME=your_username
```

Environment variables are loaded through:

```js
import dotenv from 'dotenv';
dotenv.config();
```

---

## 5. Running Tests

### Run all tests

```bash
npx playwright test
```

### Run tests in UI mode

```bash
npx playwright test --ui
```

### Run a specific test file (Example)

```bash
npx playwright test tests/ui/signinSuccessfully.spec.js
```

### Run only UI tests

```bash
npx playwright test tests/ui
```

### Show HTML report

```bash
npx playwright show-report
```

---

## 6. Project Folder Structure

```text
root/
├── .env
├── .eslintrc.cjs
├── .prettier
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
├── README.md
│
├── core/
│   ├── component/
│   │   ├── headerComponent.js
│   ├── utils/
│   │   ├── articleFactory.js
│   │   ├── urlBuilder.js
│   │   └── userFactory.js
├── dto/
│   │   └── article.js
│   │   └── user.js
├── constants/
│   ├── endpoints-urls/
│   │   └── urls.js
│   │
├── dataStorage/
│   └── data-storage.js
│
├── fixtures/
│   └── base-fixture.js
├── resourecs/
│   └── test-data.js
├── page/
│   ├── basePage.js
│   ├── homePage.js
│   ├── signinPage.js
│   ├── signupPage.js
│   └── articlePage.js
│
└── tests/
    ├── ui/
    │   ├── createArticleSuccessfully.spec.js
    │   ├── deleteCommentSuccessfully.specjs
    │   ├── postCommentSuccessfully.spec.js
    │   ├── signinSuccessfully.spec.js
    │   └── signupSuccessfully.spec.js
```

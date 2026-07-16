# Jones Automation - Exercise

Playwright automation for the contact form at https://test.netlify.app/

## Setup (2 minutes)

```bash
npm install
npx playwright install chromium
```

## Run

```bash
npm test
```

Run with a visible browser (useful for debugging):

```bash
npm run test:headed
```

## What it does

1. Fills Name, Email, Phone, Company, Website.
2. **Bonus:** changes "Number of Employees" from `1-10` to `51-500`.
3. Takes a screenshot **before** clicking "Request a call back" → saved to
   `screenshots/before-submit.png`.
4. Clicks "Request a call back".
5. Logs `Reached the thank you page ✅` to the console once the thank-you
   page/state is detected.

## If a locator breaks

The form has no stable `id`/`data-testid` attributes, so locators are based
on placeholder text and accessible role/name (Playwright's recommended,
most resilient approach). If the site markup ever changes, regenerate/verify
locators in under a minute with:

```bash
npm run codegen
```

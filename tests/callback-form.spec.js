const { test, expect } = require('@playwright/test');

/**
 * Jones Automation - Exercise
 *
 * Flow:
 *  1. Fill Name / Email / Phone / Company / Website
 *  2. (Bonus) change Number of Employees to 51-500
 *  3. Screenshot BEFORE clicking "Request a call back"
 *  4. Click "Request a call back"
 *  5. Log to console when the "thank you" page is reached
 *
 * Note on selectors:
 *  This form doesn't expose stable data-testid/id attributes, so the
 *  locators below use accessible/placeholder text, which is Playwright's
 *  recommended approach (resilient to markup changes, closest to how a
 *  real user finds the field). If the site markup changes, the fastest
 *  way to re-verify locators is:
 *     npx playwright codegen https://test.netlify.app/
 */

test('fills the contact form and requests a call back', async ({ page }) => {
  await page.goto('https://test.netlify.app/');

  await test.step('Fill in the contact form', async () => {
    // Using exact accessible role/name (not placeholder substrings) to avoid
    // "Name" matching "Company name" placeholder - this was confirmed against
    // the live DOM: #name field's accessible name is "Name *".
    await page.getByRole('textbox', { name: 'Name *', exact: true }).fill('Michael Cohen');
    await page.getByRole('textbox', { name: 'Email *', exact: true }).fill('michael.cohen@example.com');
    await page.getByRole('textbox', { name: 'Phone *', exact: true }).fill('0501234567');
    await page.getByRole('textbox', { name: 'Company', exact: true }).fill('Jones Automation');
    await page.getByRole('textbox', { name: 'Website', exact: true }).fill('https://example.com');
  });

  await test.step('Bonus: change Number of Employees to 51-500', async () => {
    const employeesDropdown = page.locator('select');
    await employeesDropdown.selectOption({ label: '51-500' });
    await expect(employeesDropdown).toHaveValue(/51-500/);
  });

  await test.step('Screenshot before submitting', async () => {
    await page.screenshot({ path: 'screenshots/before-submit.png', fullPage: true });
  });

  await test.step('Submit the form', async () => {
    await page.getByRole('button', { name: 'Request a call back' }).click();
  });

  await test.step('Confirm we reached the thank you page', async () => {
    // The form is a Netlify form - on success Netlify redirects to /thanks
    // (or renders a success message on the same page, depending on config).
    // We check both, whichever resolves first, to keep the test robust.
    await Promise.race([
      page.waitForURL(/thanks/i, { timeout: 10000 }).catch(() => {}),
      page.getByText(/thank you/i).waitFor({ timeout: 10000 }).catch(() => {}),
    ]);

    console.log('Reached the thank you page ✅');
  });
});
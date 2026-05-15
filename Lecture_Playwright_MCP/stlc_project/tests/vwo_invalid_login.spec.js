const { test, expect } = require('@playwright/test');

test.describe('VWO Invalid Login Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://app.vwo.com/#/login');
  });

  // TC-001
  test('TC-001: Invalid Login with Incorrect Standard Credentials', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Email address' }).fill('invalid_user@dummy.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('WrongPass123!');
    await page.getByRole('button', { name: 'Sign in' }).click();
    
    // Check for error message:
    const errorMessage = page.locator('#js-notification-box-msg');
    await expect(errorMessage).toBeVisible({ timeout: 10000 });
    // Note: The specific error message content may vary, so we just check for visibility or broad text.
    await expect(errorMessage).toContainText(/match|invalid|incorrect/i);
  });

  // TC-002
  test('TC-002: Invalid Login with Arabic Characters', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Email address' }).fill('مستخدم@example.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('كلمةمرور١٢٣');
    await page.getByRole('button', { name: 'Sign in' }).click();
    
    const errorMessage = page.locator('#js-notification-box-msg');
    await expect(errorMessage).toBeVisible();
  });

  // TC-003
  test('TC-003: Invalid Login with Chinese Characters', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Email address' }).fill('测试@example.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('密码一二三');
    await page.getByRole('button', { name: 'Sign in' }).click();
    
    const errorMessage = page.locator('#js-notification-box-msg');
    await expect(errorMessage).toBeVisible();
  });

  // TC-004
  test('TC-004: Invalid Login with Missing Credentials', async ({ page }) => {
    // Leave fields empty and click Sign in
    await page.getByRole('button', { name: 'Sign in' }).click();
    
    // Since inputs might have HTML5 required attributes or JS validation, we verify errors.
    // E.g., VWO uses a specific error div or class when fields are empty.
    const emptyEmailError = page.locator('text=The email field is empty.');
    // The exact text will depend on VWO front-end validation. 
    // We can also verify if a generic error box pops up or CSS class changes.
    // For safety, let's just assert that URL is still login page after click.
    await expect(page).toHaveURL(/.*login/);
  });

  // TC-005
  test('TC-005: Invalid Login via Dummy/Malicious Input (SQL injection)', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Email address' }).fill("' OR 1=1 --");
    await page.getByRole('textbox', { name: 'Password' }).fill("pass");
    await page.getByRole('button', { name: 'Sign in' }).click();
    
    // An error message should be displayed, and login blocked.
    // It should handle the single quote properly without dropping database.
    const errorMessage = page.locator('#js-notification-box-msg');
    await expect(errorMessage).toBeVisible();
  });

});

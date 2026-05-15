const { test, expect } = require('@playwright/test');

test.describe('CURA Healthcare Appointment Booking', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://katalon-demo-cura.herokuapp.com/profile.php#login');
    await page.fill('#txt-username', 'John Doe');
    await page.fill('#txt-password', 'ThisIsNotAPassword');
    await page.click('#btn-login');
    await expect(page).toHaveURL(/#appointment/);
  });

  async function dismissDatePicker(page) {
    await page.evaluate(() => {
      const dp = document.querySelector('.datepicker');
      if (dp) dp.style.display = 'none';
      const overlay = document.querySelector('.datepicker-dropdown');
      if (overlay) overlay.remove();
    });
  }

  test('TC-001: Successful Appointment Booking (Happy Path)', async ({ page }) => {
    await page.selectOption('#combo_facility', 'Tokyo CURA Healthcare Center');
    await page.locator('#chk_hospotal_readmission').setChecked(false);
    await page.click('#radio_program_medicare');
    
    // Type date for better reliability
    await page.click('#txt_visit_date');
    await page.keyboard.type('25/03/2026');
    await page.keyboard.press('Escape');
    await dismissDatePicker(page);
    
    await page.fill('#txt_comment', 'Regular checkup appointment');
    await page.click('#btn-book-appointment');
    
    await expect(page).toHaveURL(/appointment.php#summary/);
    await expect(page.locator('#facility')).toHaveText('Tokyo CURA Healthcare Center');
    await expect(page.locator('#hospital_readmission')).toHaveText('No');
    await expect(page.locator('#program')).toHaveText('Medicare');
    await expect(page.locator('#visit_date')).toHaveText('25/03/2026');
  });

  test('TC-002: Hongkong + Medicaid + Readmission', async ({ page }) => {
    await page.selectOption('#combo_facility', 'Hongkong CURA Healthcare Center');
    await page.locator('#chk_hospotal_readmission').setChecked(true);
    await page.click('#radio_program_medicaid');
    
    await page.click('#txt_visit_date');
    await page.keyboard.type('30/03/2026');
    await page.keyboard.press('Escape');
    await dismissDatePicker(page);
    
    await page.click('#btn-book-appointment');
    
    await expect(page).toHaveURL(/appointment.php#summary/);
    await expect(page.locator('#hospital_readmission')).toHaveText('Yes');
    await expect(page.locator('#program')).toHaveText('Medicaid');
  });

  test('TC-003: Seoul + None + No readmission', async ({ page }) => {
    await page.selectOption('#combo_facility', 'Seoul CURA Healthcare Center');
    await page.locator('#chk_hospotal_readmission').setChecked(false);
    await page.click('#radio_program_none');
    
    await page.click('#txt_visit_date');
    await page.keyboard.type('01/04/2026');
    await page.keyboard.press('Escape');
    await dismissDatePicker(page);
    
    await page.click('#btn-book-appointment');
    
    await expect(page).toHaveURL(/appointment.php#summary/);
    await expect(page.locator('#facility')).toHaveText('Seoul CURA Healthcare Center');
    await expect(page.locator('#program')).toHaveText('None');
  });

  test('TC-006: Verify Facility Dropdown Options', async ({ page }) => {
    const options = await page.locator('#combo_facility option').allTextContents();
    expect(options).toContain('Tokyo CURA Healthcare Center');
    expect(options).toContain('Hongkong CURA Healthcare Center');
    expect(options).toContain('Seoul CURA Healthcare Center');
    expect(options.length).toBe(3);
  });

  test('TC-007: Verify Radio Button Mutual Exclusivity', async ({ page }) => {
    await page.click('#radio_program_medicaid');
    expect(await page.locator('#radio_program_medicaid').isChecked()).toBeTruthy();
    expect(await page.locator('#radio_program_medicare').isChecked()).toBeFalsy();
    
    await page.click('#radio_program_none');
    expect(await page.locator('#radio_program_none').isChecked()).toBeTruthy();
    expect(await page.locator('#radio_program_medicaid').isChecked()).toBeFalsy();
  });

  test('TC-010: Verify Appointment Appears in History', async ({ page }) => {
    // Book first
    await page.click('#txt_visit_date');
    await page.keyboard.type('05/04/2026');
    await page.keyboard.press('Escape');
    await dismissDatePicker(page);
    await page.click('#btn-book-appointment');
    await page.waitForURL(/summary/);
    
    // Check History
    await page.click('#menu-toggle');
    await page.click('a:has-text("History")');
    await page.waitForURL(/history/);
    const historyCount = await page.locator('.panel-info').count();
    expect(historyCount).toBeGreaterThan(0);
  });

});

test.describe('CURA Healthcare Login & Negative', () => {

  test('TC-009: Login with Invalid Credentials', async ({ page }) => {
    await page.goto('https://katalon-demo-cura.herokuapp.com/profile.php#login');
    await page.fill('#txt-username', 'wrong_user');
    await page.fill('#txt-password', 'wrong_pass');
    await page.click('#btn-login');
    await expect(page.locator('.text-danger')).toBeVisible();
    await expect(page.locator('.text-danger')).toHaveText(/Login failed/);
  });

  test('TC-005: Verify Go to Homepage Link', async ({ page }) => {
    await page.goto('https://katalon-demo-cura.herokuapp.com/profile.php#login');
    await page.fill('#txt-username', 'John Doe');
    await page.fill('#txt-password', 'ThisIsNotAPassword');
    await page.click('#btn-login');
    
    // Book to get to summary
    await page.click('#txt_visit_date');
    await page.keyboard.type('06/04/2026');
    await page.keyboard.press('Escape');
    await page.click('#btn-book-appointment');
    
    await page.click('text=Go to Homepage');
    await expect(page).toHaveURL('https://katalon-demo-cura.herokuapp.com/');
  });
});

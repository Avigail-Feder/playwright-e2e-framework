import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('should login with standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory.html/);
});

test('should not login with invalid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('invalid_user', 'invalid_pass');

    await expect(page.locator('[data-test="error"]')).toBeVisible();
});
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Inventory Page', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('should display products on inventory page', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const productCount = await inventoryPage.getProductCount();
    
    expect(productCount).toBeGreaterThan(0);
  });

  test('should add product to cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    
    await inventoryPage.addProductToCart('sauce-labs-backpack');
    await expect(page.locator('.shopping_cart_badge')).toContainText('1');
  });

  test('should navigate to cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    
    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/cart.html/);
  });

  test('should sort products by price low to high', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortProducts('lohi');
    await page.waitForLoadState('networkidle');
    const firstProductPrice = await page.locator('.inventory_item_price').first().textContent();    
    expect(firstProductPrice).toBe('$7.99');
  });
});

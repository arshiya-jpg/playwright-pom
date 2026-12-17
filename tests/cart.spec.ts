import { test, expect } from '../fixtures/test';

test('adding a product updates the cart badge', async ({ loginPage, inventoryPage }) => {
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await expect(inventoryPage.cartBadge).toHaveText('1');
});

import { test, expect } from '../fixtures/test';

test.beforeEach(async ({ loginPage }) => {
  await loginPage.open();
});

test('valid user can log in', async ({ loginPage, inventoryPage }) => {
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(inventoryPage.title).toHaveText('Products');
});

test('locked user sees an error', async ({ loginPage }) => {
  await loginPage.login('locked_out_user', 'secret_sauce');
  await expect(loginPage.error).toContainText('locked out');
});

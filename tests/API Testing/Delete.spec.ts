import{ test,expect } from '@playwright/test';

test('delete: remove data', async ({ request }) => {
  const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');

  console.log('DELETE status:', response.status());
  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();

  const body = await response.json();
  expect(body).toEqual({});
  console.log('DELETE body:', body);
});

import{test, expect, request} from '@playwright/test';



test('GET: retrieve data', async ({ request }) => {
  const response = await request.get('https://demo.playwright.dev/api-mocking/api/v1/fruits'); // use your API URL
  expect(response.status()).toBe(200);

  const fruits: { name: string }[] = await response.json();
  console.log('Total Fruits:', fruits.length);
  expect(fruits.length).toBeGreaterThan(0);
  console.log('first fruit:' ,fruits[0].name);
});

test('Negative: missing post gives 404', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/101');
  expect(response.status()).toBe(404); // the POSTed id 101 was not saved
});

test('Negative: no token gives 401', async ({ request }) => {
  const response = await request.get('https://httpbin.org/bearer');
  expect(response.status()).toBe(401);
});
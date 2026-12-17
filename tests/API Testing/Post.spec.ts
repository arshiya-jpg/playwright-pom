import { test, expect } from '@playwright/test';

test('Post: send data', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: { userId: 1, title: 'Test Engineer' },
  });

  expect(response.status()).toBe(201);
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toContain('application/json');

  const body = await response.json();
  console.log('Data received:', body);
  expect(body.id).toBeDefined();
  expect(body.title).toBe('Test Engineer');
  console.log('Title:', body.title);
  expect(body.userId).toBe(1);
});

test('Negative: POST without token gives 401', async ({ request }) => {
  const response = await request.post('https://dummyjson.com/auth/products', {
    data: { title: 'Mango' },
  });
 console.log('Status:', response.status()); // always prints
  expect(response.status()).toBe(401);       // then checks
});
//Because your playwright.config.ts has this line:


//in cnfg file :fullyParallel: true,it lets tests run at the same time, even tests in the same file, so the run finishes faster.

//To always run one by one, change it to:fullyParallel: false,workers: 1,
//npx playwright test Post.spec.ts --project=chromium --workers=1
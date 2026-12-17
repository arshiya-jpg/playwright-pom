import { test, expect } from '@playwright/test';

test('put: replace data', async ({ request }) => {
  const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
    data: { userId: 1, id: 1, title: 'Senior Test Engineer' },
  });
  console.log('PUT status:', response.status());
  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toContain('application/json');

  const body = await response.json();
  console.log('PUT body:', body);
  expect(body.id).toBe(1);
  expect(body.userId).toBe(1);
  expect(body.title).toBe('Senior Test Engineer');
  expect(body.body).toBeUndefined(); // PUT replaces all, so old body is gone
});

test('patch: update data', async ({ request }) => {
  const response = await request.patch('https://jsonplaceholder.typicode.com/posts/1', {
    data: { title: 'Senior Test Engineer' }, // only what we change
  });
  console.log('PATCH status:', response.status());
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');

  const body = await response.json();
  console.log('PATCH body:', body);
  expect(body.title).toBe('Senior Test Engineer');
  expect(body.body).toBeDefined(); // PATCH keeps old body
});
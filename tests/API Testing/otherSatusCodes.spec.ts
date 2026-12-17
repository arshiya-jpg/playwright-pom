import { test, expect } from '@playwright/test';
// 200  OK                     201  Created
// 204  No Content             301  Moved Permanently

// 302  Found                  400  Bad Request
// 401  Unauthorized           403  Forbidden

// 404  Not Found              405  Method Not Allowed
// 409  Conflict               415  Unsupported Media Type

// 429  Too Many Requests      500  Internal Server Error
// 502  Bad Gateway            503  Service Unavailable

// 504  Gateway Timeout

test('204: no content', async ({ request }) => {
  const response = await request.delete('https://httpbin.org/status/204');
  console.log('Status:', response.status());
  expect(response.status()).toBe(204);
});

test('400: wrong password', async ({ request }) => {
  const response = await request.post('https://dummyjson.com/auth/login', {
    data: { username: 'emilys', password: 'wrong' },
  });
  console.log('Status:', response.status());
  expect(response.status()).toBe(400);
});

test('401: no token', async ({ request }) => {
  const response = await request.get('https://dummyjson.com/auth/me');
  console.log('Status:', response.status());
  expect(response.status()).toBe(401);
});

test('403: not allowed', async ({ request }) => {
  const response = await request.get('https://httpbin.org/status/403');
  console.log('Status:', response.status());
  expect(response.status()).toBe(403);
});

test('404: not found', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/9999');
  console.log('Status:', response.status());
  expect(response.status()).toBe(404);
});

test('500: server error', async ({ request }) => {
  const response = await request.get('https://httpbin.org/status/500');
  console.log('Status:', response.status());
  expect(response.status()).toBe(500);
});
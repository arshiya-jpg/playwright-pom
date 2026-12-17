
import { test, expect } from '@playwright/test';

//log in, get the token, then send it in headers.
test('authentication: use bearer token', async ({ request }) => {
  // step 1: login
  const login = await request.post('https://dummyjson.com/auth/login', {
    data: { username: 'emilys', password: 'emilyspass' },
  });
  const loginBody = await login.json();
  const token = loginBody.accessToken;

  // step 2: use the token
  const response = await request.get('https://dummyjson.com/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
  console.log('Status:', response.status());
  expect(response.status()).toBe(200);
});

//in interview I call the login API, save the token from the response,
//  and pass it in the Authorization header as Bearer <token> for protected requests."
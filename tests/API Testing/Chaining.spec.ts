
import{ test,expect } from '@playwright/test';

//2. Chaining: take the id from the first response and use it in the second URL.

test('chaining: use id in next request', async ({ request }) => {
  // step 1: get all posts
  const first = await request.get('https://jsonplaceholder.typicode.com/posts');
  const posts = await first.json();
  const id = posts[0].id;

  // step 2: get that one post
  const second = await request.get(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const post = await second.json();
  console.log('Id:', post.id);
  expect(post.id).toBe(id);
});
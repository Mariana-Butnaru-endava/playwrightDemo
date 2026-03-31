import { test, expect } from '@playwright/test';

test.beforeAll('BeforeAll', async () => {
  console.log("Before all tests");
});

test.afterAll('AfterAll', async () => {
  console.log("After all tests");
});

test.beforeEach('BeforeEach', async ({ page }) => {
  console.log("Before each test");
});

test.afterEach('AfterEach', async ({ page }) => {
  console.log("After each test");
});

test('test2', async ({ page }) => {
  console.log("test2");
});

test('test3', { tag: '@smoke' }, async ({ page }) => {
  console.log("test3");
});

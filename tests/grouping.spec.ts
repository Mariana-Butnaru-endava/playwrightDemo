import { test, expect } from '@playwright/test';

test.describe('Group1', () => {
  test('test', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.locator('#datepicker').click();
    await page.getByRole('link', { name: '28' }).click();
    await page.locator('#txtDate').click();
    await page.getByRole('link', { name: '31' }).click();

    await page.getByPlaceholder('Start Date').fill('2026-04-01');
    await page.getByPlaceholder('End Date').fill('2026-04-04');
    await page.locator('#post-body-1307673142697428135').getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByPlaceholder('Start Date')).toHaveValue('2026-04-01');
    await expect(page.getByPlaceholder('End Date')).toHaveValue('2026-04-04');
  });
});

test.describe('Group2', () => {
  test('test3', async ({ page }) => {
    console.log("test3");
  });
})
const { expect } = require('@playwright/test');
const { createBdd } = require('playwright-bdd');
const homeUrl = require('./home-url');

const { Given, When, Then } = createBdd();

Given('bài Mặt Trời, Mặt Trăng và Trái Đất đã mở', async ({ page }) => {
  await page.goto(homeUrl + '#mat-troi-mat-trang-trai-dat');
});

When('chọn Mặt Trăng trong danh sách', async ({ page }) => {
  await page.getByRole('complementary').getByRole('button', { name: 'Mặt Trăng' }).click();
});

Then('thông tin Mặt Trăng hiển thị với chu kỳ {string}', async ({ page }, period) => {
  await expect(page.getByRole('heading', { name: 'Mặt Trăng', exact: true })).toBeVisible();
  await expect(page.getByText(period)).toBeVisible();
});

When('trả lời câu hỏi bằng {string}', async ({ page }, name) => {
  await page.locator('.quiz').getByRole('button', { name, exact: true }).click();
});

Then('bài học phản hồi {string}', async ({ page }, feedback) => {
  await expect(page.getByRole('status')).toContainText(feedback);
});

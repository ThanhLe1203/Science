const { expect } = require('@playwright/test');
const { createBdd } = require('playwright-bdd');
const homeUrl = require('../home-url');

const { Given, When, Then } = createBdd();

Given('bài Mặt Trời, Mặt Trăng và Trái Đất đang mở', async ({ page }) => {
  await page.goto(homeUrl + '#mat-troi-mat-trang-trai-dat');
});

When('chọn {string} trong danh sách thiên thể của bài học', async ({ page }, body) => {
  await page.getByRole('complementary').getByRole('button', { name: body }).click();
});

Then('thông tin {string} hiển thị {string}', async ({ page }, body, period) => {
  await expect(page.getByRole('heading', { name: body, exact: true })).toBeVisible();
  await expect(page.getByText(period)).toBeVisible();
});

When('chọn đáp án {string} trong câu hỏi của bài học', async ({ page }, answer) => {
  await page.locator('.quiz').getByRole('button', { name: answer, exact: true }).click();
});

Then('bài học phản hồi {string}', async ({ page }, feedback) => {
  await expect(page.getByRole('status')).toContainText(feedback);
});

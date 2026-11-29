const { expect } = require('@playwright/test');
const { createBdd } = require('playwright-bdd');
const homeUrl = require('./home-url');

const { Given, When, Then } = createBdd();
const main = page => page.getByRole('main');

Given('trang chủ đã mở', async ({ page }) => {
  await page.goto(homeUrl);
});

Then('tiêu đề {string} hiển thị', async ({ page }, name) => {
  await expect(page.getByRole('heading', { name })).toBeVisible();
});

When('mở danh mục Khoa học', async ({ page }) => {
  await main(page).getByRole('link', { name: /Khoa học/ }).click();
});

Then('hai liên kết bài Khoa học hiển thị', async ({ page }) => {
  await expect(main(page).getByRole('link', { name: /Khám phá hệ Mặt Trời/ })).toBeVisible();
  await expect(main(page).getByRole('link', { name: /Khám phá Mặt Trời, Mặt Trăng và Trái Đất/ })).toBeVisible();
});

When('mở Tiếng Anh từ điều hướng Môn học', async ({ page }) => {
  await page.getByRole('navigation', { name: 'Môn học' }).getByRole('link', { name: 'Tiếng Anh' }).click();
});

Then('từ vựng về vũ trụ có từ {string}', async ({ page }, word) => {
  await expect(main(page).getByRole('heading', { name: 'Từ vựng về vũ trụ' })).toBeVisible();
  await expect(main(page).getByText(word, { exact: true }).first()).toBeVisible();
});

When('chọn từ {string}', async ({ page }, name) => {
  await main(page).getByRole('button', { name, exact: true }).click();
});

Then('bài Tiếng Anh phản hồi {string}', async ({ page }, feedback) => {
  await expect(main(page).getByRole('status')).toContainText(feedback);
});

Then('tiêu đề chính trong nội dung là {string}', async ({ page }, name) => {
  await expect(main(page).getByRole('heading', { level: 1, name, exact: true })).toBeVisible();
});

When('mở bài Khoa học {string}', async ({ page }, name) => {
  await main(page).getByRole('link', { name: new RegExp(name) }).click();
});

Then('mô hình 3D của hệ Mặt Trời hiển thị', async ({ page }) => {
  await expect(main(page).getByRole('group', { name: 'Mô hình 3D của hệ Mặt Trời' })).toBeVisible();
});

Then('mô hình quỹ đạo Mặt Trăng và Trái Đất hiển thị', async ({ page }) => {
  await expect(main(page).getByLabel('Mô hình Mặt Trăng quay quanh Trái Đất khi Trái Đất quay quanh Mặt Trời')).toBeVisible();
});

When('theo liên kết {string} trong nội dung', async ({ page }, name) => {
  await main(page).getByRole('link', { name, exact: true }).click();
});

const { expect } = require('@playwright/test');
const { createBdd } = require('playwright-bdd');
const homeUrl = require('../home-url');

const { Given, When, Then } = createBdd();

Given('trang chủ Trạm Khám Phá đang hiển thị', async ({ page }) => {
  await page.goto(homeUrl);
  await expect(page.getByRole('heading', { name: 'Trạm Khám Phá' })).toBeVisible();
});

When('mở Khoa học từ nội dung chính', async ({ page }) => {
  await page.getByRole('main').getByRole('link', { name: /Khoa học/ }).click();
});

Then('danh mục hiển thị liên kết đến hai bài Khoa học', async ({ page }) => {
  const content = page.getByRole('main');
  await expect(content.getByRole('link', { name: /Khám phá hệ Mặt Trời/ })).toBeVisible();
  await expect(content.getByRole('link', { name: /Khám phá Mặt Trời, Mặt Trăng và Trái Đất/ })).toBeVisible();
});

When('mở Tiếng Anh từ thanh điều hướng Môn học', async ({ page }) => {
  await page.getByRole('navigation', { name: 'Môn học' }).getByRole('link', { name: 'Tiếng Anh' }).click();
});

Then('bài từ vựng về vũ trụ hiển thị từ {string}', async ({ page }, word) => {
  const content = page.getByRole('main');
  await expect(content.getByRole('heading', { name: 'Từ vựng về vũ trụ' })).toBeVisible();
  await expect(content.getByText(word, { exact: true }).first()).toBeVisible();
});

When('chọn đáp án từ vựng {string}', async ({ page }, answer) => {
  await page.getByRole('main').getByRole('button', { name: answer, exact: true }).click();
});

Then('bài từ vựng phản hồi {string}', async ({ page }, feedback) => {
  await expect(page.getByRole('main').getByRole('status')).toContainText(feedback);
});

const scienceHeading = page => page.getByRole('main').getByRole('heading', { level: 1, name: 'Khoa học', exact: true });

Given('danh mục Khoa học được mở từ trang chủ', async ({ page }) => {
  await page.goto(homeUrl);
  await page.getByRole('main').getByRole('link', { name: /Khoa học/ }).click();
  await expect(scienceHeading(page)).toBeVisible();
});

When('mở bài Hệ Mặt Trời 3D', async ({ page }) => {
  await page.getByRole('main').getByRole('link', { name: /Khám phá hệ Mặt Trời/ }).click();
});

Then('bài Hệ Mặt Trời hiển thị mô hình 3D', async ({ page }) => {
  const content = page.getByRole('main');
  await expect(content.getByRole('heading', { level: 1, name: 'Khám phá hệ Mặt Trời', exact: true })).toBeVisible();
  await expect(content.getByRole('group', { name: 'Mô hình 3D của hệ Mặt Trời' })).toBeVisible();
});

When('chọn liên kết Về Khoa học', async ({ page }) => {
  await page.getByRole('main').getByRole('link', { name: 'Về Khoa học', exact: true }).click();
});

Then('tiêu đề danh mục Khoa học hiển thị', async ({ page }) => {
  await expect(scienceHeading(page)).toBeVisible();
});

When('mở bài Mặt Trời, Mặt Trăng và Trái Đất từ danh mục', async ({ page }) => {
  await page.getByRole('main').getByRole('link', { name: /Khám phá Mặt Trời, Mặt Trăng và Trái Đất/ }).click();
});

Then('bài học hiển thị mô hình quỹ đạo Mặt Trăng và Trái Đất', async ({ page }) => {
  const content = page.getByRole('main');
  await expect(content.getByRole('heading', { level: 1, name: 'Mặt Trời, Mặt Trăng và Trái Đất', exact: true })).toBeVisible();
  await expect(content.getByLabel('Mô hình Mặt Trăng quay quanh Trái Đất khi Trái Đất quay quanh Mặt Trời')).toBeVisible();
});

When('chọn liên kết Trang chủ trong danh mục', async ({ page }) => {
  await page.getByRole('main').getByRole('link', { name: 'Trang chủ', exact: true }).click();
});

Then('tiêu đề chính Trạm Khám Phá hiển thị', async ({ page }) => {
  await expect(page.getByRole('main').getByRole('heading', { level: 1, name: 'Trạm Khám Phá', exact: true })).toBeVisible();
});

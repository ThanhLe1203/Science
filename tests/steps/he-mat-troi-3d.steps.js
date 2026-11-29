const { expect } = require('@playwright/test');
const { createBdd, test: base } = require('playwright-bdd');
const homeUrl = require('../home-url');

const test = base.extend({
  orbitView: async ({}, use) => {
    await use({ initialEarthStyle: null });
  },
});

module.exports = { test };

const { Given, When, Then } = createBdd(test);
const model = page => page.getByRole('group', { name: 'Mô hình 3D của hệ Mặt Trời' });
const earth = page => model(page).getByRole('button', { name: 'Trái Đất', exact: true });
const sun = page => model(page).getByRole('button', { name: 'Mặt Trời', exact: true });
const saturn = page => page.getByRole('complementary').getByRole('button', { name: 'Sao Thổ', exact: true });

Given('mô hình 3D được mở với quỹ đạo tạm dừng', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(homeUrl + '#he-mat-troi');
  await page.getByRole('button', { name: 'Tạm dừng' }).click();
});

Then('mô hình và danh sách mỗi nơi có {int} thiên thể', async ({ page }, count) => {
  await expect(model(page).getByRole('button')).toHaveCount(count);
  await expect(page.getByRole('complementary').getByRole('button')).toHaveCount(count);
});

Then('hộp thoại thông tin được ẩn', async ({ page }) => {
  await expect(page.getByRole('dialog')).toBeHidden();
});

When('chọn Mặt Trời trên mô hình', async ({ page }) => {
  await sun(page).click();
});

Then('hộp thoại hiển thị tiêu đề Mặt Trời', async ({ page }) => {
  await expect(page.getByRole('dialog').getByRole('heading', { name: 'Mặt Trời', exact: true })).toBeVisible();
});

When('đóng thông tin bằng nút Đóng', async ({ page }) => {
  await page.getByRole('dialog').getByRole('button', { name: 'Đóng' }).click();
});

Then('tiêu điểm trở về Mặt Trời trên mô hình', async ({ page }) => {
  await expect(sun(page)).toBeFocused();
});

When('chọn Sao Thổ trong danh sách', async ({ page }) => {
  await saturn(page).click();
});

Then('hộp thoại hiển thị tiêu đề Sao Thổ và nội dung {string}', async ({ page }, period) => {
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading', { name: 'Sao Thổ' })).toBeVisible();
  await expect(dialog).toContainText(period);
});

When('đóng thông tin bằng phím Escape', async ({ page }) => {
  await page.keyboard.press('Escape');
});

Then('tiêu điểm trở về Sao Thổ trong danh sách', async ({ page }) => {
  await expect(saturn(page)).toBeFocused();
});

Given('vị trí hiển thị ban đầu của Trái Đất được ghi lại', async ({ page, orbitView }) => {
  orbitView.initialEarthStyle = await earth(page).getAttribute('style');
});

When('kéo chuột để xoay mô hình', async ({ page }) => {
  const bounds = await model(page).boundingBox();
  expect(bounds).not.toBeNull();
  const x = bounds.x + 36;
  const y = bounds.y + 36;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 70, y + 24, { steps: 6 });
  await page.mouse.up();
});

Then('vị trí hiển thị của Trái Đất khác ban đầu', async ({ page, orbitView }) => {
  await expect(earth(page)).not.toHaveAttribute('style', orbitView.initialEarthStyle);
});

When('đặt lại góc nhìn', async ({ page }) => {
  await page.getByRole('button', { name: 'Đặt lại góc nhìn' }).click();
});

Then('vị trí hiển thị của Trái Đất trở về ban đầu', async ({ page, orbitView }) => {
  await expect(earth(page)).toHaveAttribute('style', orbitView.initialEarthStyle);
});

When('nghiêng góc nhìn lên', async ({ page }) => {
  await page.getByRole('button', { name: 'Nghiêng lên' }).click();
});

When('tiếp tục chuyển động quỹ đạo', async ({ page }) => {
  await page.getByRole('button', { name: 'Tiếp tục' }).click();
});

When('tạm dừng chuyển động quỹ đạo', async ({ page }) => {
  await page.getByRole('button', { name: 'Tạm dừng' }).click();
});

Then('tọa độ ngang của Trái Đất giữ nguyên sau {int} khung hình', async ({ page }, frames) => {
  const [before, after] = await earth(page).evaluate(async (element, frames) => {
    const before = element.style.left;
    for (let frame = 0; frame < frames; frame++) await new Promise(requestAnimationFrame);
    return [before, element.style.left];
  }, frames);
  expect(after).toBe(before);
});

When('thu màn hình về {int} x {int}', async ({ page }, width, height) => {
  await page.setViewportSize({ width, height });
});

Then('mô hình nằm dưới danh sách và mép phải không vượt quá {int} px', async ({ page }, width) => {
  const list = await page.getByRole('complementary').boundingBox();
  const bounds = await model(page).boundingBox();
  expect(bounds.y).toBeGreaterThanOrEqual(list.y + list.height);
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(width);
});

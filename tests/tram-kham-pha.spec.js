const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { test, expect } = require('@playwright/test');

const homeUrl = pathToFileURL(path.join(__dirname, '..', 'dist', 'index.html')).href;

test('Trang chủ mở hai bài Khoa học và bài Tiếng Anh', async ({ page }) => {
  await test.step("Mở trang chủ", async () => {
    await page.goto(homeUrl);
    await expect(page.getByRole('heading', { name: 'Trạm Khám Phá' })).toBeVisible();
  });
  const content = page.getByRole('main');
  await test.step("Mở Khoa học và xem hai bài học", async () => {
    await content.getByRole('link', { name: /Khoa học/ }).click();
    await expect(content.getByRole('link', { name: /Khám phá hệ Mặt Trời/ })).toBeVisible();
    await expect(content.getByRole('link', { name: /Khám phá Mặt Trời, Mặt Trăng và Trái Đất/ })).toBeVisible();
  });
  await test.step("Mở Tiếng Anh và xem từ vựng", async () => {
    await page.getByRole('navigation', { name: 'Môn học' }).getByRole('link', { name: 'Tiếng Anh' }).click();
    await expect(content.getByRole('heading', { name: 'Từ vựng về vũ trụ' })).toBeVisible();
    await expect(content.getByText('Earth', { exact: true }).first()).toBeVisible();
  });
  await test.step("Chọn Sun và xem phản hồi", async () => {
    await content.getByRole('button', { name: 'Sun', exact: true }).click();
    await expect(content.getByRole('status')).toContainText('Hãy thử lại');
  });
  await test.step("Chọn Moon và xem phản hồi", async () => {
    await content.getByRole('button', { name: 'Moon', exact: true }).click();
    await expect(content.getByRole('status')).toContainText('Đúng rồi');
  });
});

test('NAV-01 — Mở hai bài từ danh mục Khoa học', async ({ page }) => {
  const content = page.getByRole('main');
  const scienceHeading = content.getByRole('heading', { level: 1, name: 'Khoa học', exact: true });
  const backToScience = content.getByRole('link', { name: 'Về Khoa học', exact: true });

  await test.step("Vào danh mục Khoa học từ trang chủ", async () => {
    await page.goto(homeUrl);
    await content.getByRole('link', { name: /Khoa học/ }).click();
    await expect(scienceHeading).toBeVisible();
  });

  await test.step("Mở bài Hệ Mặt Trời 3D rồi về Khoa học", async () => {
    await content.getByRole('link', { name: /Khám phá hệ Mặt Trời/ }).click();
    await expect(content.getByRole('heading', { level: 1, name: 'Khám phá hệ Mặt Trời', exact: true })).toBeVisible();
    await expect(content.getByRole('group', { name: 'Mô hình 3D của hệ Mặt Trời' })).toBeVisible();
    await backToScience.click();
    await expect(scienceHeading).toBeVisible();
  });

  await test.step("Mở bài Mặt Trời, Mặt Trăng và Trái Đất rồi về Khoa học", async () => {
    await content.getByRole('link', { name: /Khám phá Mặt Trời, Mặt Trăng và Trái Đất/ }).click();
    await expect(content.getByRole('heading', { level: 1, name: 'Mặt Trời, Mặt Trăng và Trái Đất', exact: true })).toBeVisible();
    await expect(content.getByLabel('Mô hình Mặt Trăng quay quanh Trái Đất khi Trái Đất quay quanh Mặt Trời')).toBeVisible();
    await backToScience.click();
    await expect(scienceHeading).toBeVisible();
  });

  await test.step("Quay lại trang chủ từ danh mục Khoa học", async () => {
    await content.getByRole('link', { name: 'Trang chủ', exact: true }).click();
    await expect(content.getByRole('heading', { level: 1, name: 'Trạm Khám Phá', exact: true })).toBeVisible();
  });
});

test.describe('Hệ Mặt Trời 3D', () => {
  test.beforeEach(async ({ page }) => {
    await test.step("Mở mô hình 3D và tạm dừng quỹ đạo", async () => {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.goto(homeUrl + '#he-mat-troi');
      await page.getByRole('button', { name: 'Tạm dừng' }).click();
    });
  });

  test('Chọn thiên thể từ mô hình và danh sách để mở thông tin', async ({ page }) => {
    const model = page.getByRole('group', { name: 'Mô hình 3D của hệ Mặt Trời' });
    const list = page.getByRole('complementary');
    const dialog = page.getByRole('dialog');

    await test.step("Kiểm tra chín thiên thể trong mô hình và danh sách", async () => {
      await expect(model.getByRole('button')).toHaveCount(9);
      await expect(list.getByRole('button')).toHaveCount(9);
      await expect(dialog).toBeHidden();
    });

    const sun = model.getByRole('button', { name: 'Mặt Trời', exact: true });
    await test.step("Bấm Mặt Trời trên mô hình để mở thông tin", async () => {
      await sun.click();
      await expect(dialog.getByRole('heading', { name: 'Mặt Trời', exact: true })).toBeVisible();
    });
    await test.step("Đóng thông tin Mặt Trời", async () => {
      await dialog.getByRole('button', { name: 'Đóng' }).click();
      await expect(dialog).toBeHidden();
      await expect(sun).toBeFocused();
    });

    const saturn = list.getByRole('button', { name: 'Sao Thổ', exact: true });
    await test.step("Chọn Sao Thổ từ danh sách", async () => {
      await saturn.click();
      await expect(dialog.getByRole('heading', { name: 'Sao Thổ' })).toBeVisible();
      await expect(dialog).toContainText('29 năm');
    });
    await test.step("Đóng thông tin Sao Thổ bằng Esc", async () => {
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
      await expect(saturn).toBeFocused();
    });
  });

  test('Kéo, chỉnh độ nghiêng và đặt lại góc nhìn', async ({ page }) => {
    const model = page.getByRole('group', { name: 'Mô hình 3D của hệ Mặt Trời' });
    const earth = model.getByRole('button', { name: 'Trái Đất', exact: true });
    const initial = await earth.getAttribute('style');
    await test.step("Kéo chuột để xoay mô hình", async () => {
      const bounds = await model.boundingBox();
      expect(bounds).not.toBeNull();
      const x = bounds.x + 36;
      const y = bounds.y + 36;
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x + 70, y + 24, { steps: 6 });
      await page.mouse.up();
      await expect(earth).not.toHaveAttribute('style', initial);
      await expect(page.getByRole('dialog')).toBeHidden();
    });

    const reset = page.getByRole('button', { name: 'Đặt lại góc nhìn' });
    await test.step("Đặt lại góc nhìn sau khi kéo", async () => {
      await reset.click();
      await expect(earth).toHaveAttribute('style', initial);
    });
    await test.step("Nghiêng góc nhìn lên", async () => {
      await page.getByRole('button', { name: 'Nghiêng lên' }).click();
      await expect(earth).not.toHaveAttribute('style', initial);
    });
    await test.step("Trở về góc nhìn mặc định", async () => {
      await reset.click();
      await expect(earth).toHaveAttribute('style', initial);
    });
  });

  test('Quỹ đạo chuyển động khi tiếp tục và đứng yên khi tạm dừng', async ({ page }) => {
    const model = page.getByRole('group', { name: 'Mô hình 3D của hệ Mặt Trời' });
    const earth = model.getByRole('button', { name: 'Trái Đất', exact: true });
    const initial = await earth.getAttribute('style');
    await test.step("Tiếp tục để quan sát Trái Đất chuyển động", async () => {
      await page.getByRole('button', { name: 'Tiếp tục' }).click();
      await expect(earth).not.toHaveAttribute('style', initial);
    });
    await test.step("Tạm dừng và kiểm tra Trái Đất đứng yên", async () => {
      await page.getByRole('button', { name: 'Tạm dừng' }).click();
      const pausedPositions = await earth.evaluate(async element => {
        const before = element.style.left;
        for (let frame = 0; frame < 8; frame++) await new Promise(requestAnimationFrame);
        return [before, element.style.left];
      });
      expect(pausedPositions[1]).toBe(pausedPositions[0]);
    });
  });

  test('Danh sách nằm trên mô hình ở màn hình hẹp', async ({ page }) => {
    await test.step("Thu về màn hình hẹp và kiểm tra bố cục", async () => {
      await page.setViewportSize({ width: 390, height: 844 });
      const list = await page.getByRole('complementary').boundingBox();
      const model = await page.getByRole('group', { name: 'Mô hình 3D của hệ Mặt Trời' }).boundingBox();
      expect(model.y).toBeGreaterThanOrEqual(list.y + list.height);
      expect(model.x + model.width).toBeLessThanOrEqual(390);
    });
  });
});

test('Bài Mặt Trời, Mặt Trăng và Trái Đất có thông tin và phản hồi câu hỏi', async ({ page }) => {
  await test.step("Mở bài và chọn Mặt Trăng", async () => {
    await page.goto(homeUrl + '#mat-troi-mat-trang-trai-dat');
    await page.getByRole('complementary').getByRole('button', { name: 'Mặt Trăng' }).click();
    await expect(page.getByRole('heading', { name: 'Mặt Trăng', exact: true })).toBeVisible();
    await expect(page.getByText('Khoảng 27 ngày')).toBeVisible();
  });
  await test.step("Trả lời câu hỏi về Mặt Trăng", async () => {
    await page.locator('.quiz').getByRole('button', { name: 'Mặt Trăng', exact: true }).click();
    await expect(page.getByRole('status')).toContainText('Đúng rồi');
  });
});

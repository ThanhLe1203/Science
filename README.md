# Science

## Kiểm thử Playwright BDD

Các kịch bản Gherkin nằm trong `tests/features`. Định nghĩa các bước JavaScript nằm trong `tests/steps`.

```sh
npm ci
npx playwright install chromium
npm test
```

| Lệnh | Chức năng |
| --- | --- |
| `npm run test:bddgen` | Sinh test Playwright trong `.features-gen` |
| `npm test -- --list` | Liệt kê các kịch bản |
| `npm test -- --grep @NAV-01` | Chạy kịch bản NAV-01 |
| `npm run test:ui` | Mở Playwright UI |
| `npm run test:gui` | Chạy với trình duyệt hiển thị và thao tác chậm |

Các lệnh chạy test tự sinh lại test Playwright. Đặt biến môi trường `PLAYWRIGHT_CHANNEL` thành `msedge` hoặc `chrome` để dùng trình duyệt đã cài tương ứng.

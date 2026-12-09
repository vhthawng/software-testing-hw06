# API-C-003 — PUT /api/products/:id accepts zero, negative, and non-numeric price values

Severity: High (business validation / financial integrity). Status: reproduced on original SUT `85af3ba`. Source: FR-15 ("Giá: bắt buộc, phải là số dương (> 0)"). Representative case: `C-011`.

## Tái hiện thật

1. Tạo sản phẩm `target` và `control` bằng Admin JWT. Mọi request có `X-Student-Id: 23120355`.
2. Gọi `PUT /api/products/{target.id}` với `price = 0` (`C-011`), `price = -1` (`C-012`, `C-039`), `price = -100000` (`C-013`), hoặc `price = "abc"` (`C-018`).
3. Gọi `GET /api/products/{target.id}` kiểm tra giá trị đã lưu.

Expected: Tất cả giá trị không phải số dương (`<= 0` hoặc `"abc"`) phải bị từ chối `4xx` và `target` giữ nguyên baseline.

Actual: `PUT /api/products/:id` trả HTTP 200 và lưu trực tiếp `0`, `-1`, `-100000`, `"abc"` vào CSDL.

## Bằng chứng

- [Actual request/response trace (C-011)](../evidence/api-c/runs/1796765725143-60ee21fb/C-011.json), credentials redacted.
- [Native Newman HTML (C-011)](../evidence/api-c/runs/1796765725143-60ee21fb/C-011.html).
- [Full 51-case run summary](../evidence/api-c/runs/1796765725143-60ee21fb/summary.json).
- Related failed cases: `C-011, C-012, C-013, C-018, C-039`.

GitHub Issue: https://github.com/vhthawng/software-testing-hw06/issues/12

## Screenshot bằng chứng (Newman Failed Tests)

![Actual C-011 Newman Failed Tests report](../evidence/api-c/runs/1796765725143-60ee21fb/C-011-report.png)

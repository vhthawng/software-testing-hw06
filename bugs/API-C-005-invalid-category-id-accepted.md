# API-C-005 — PUT /api/products/:id accepts non-existent, deleted, zero, negative, null, and non-numeric category_id

Severity: Medium (referential integrity violation). Status: reproduced on original SUT `85af3ba`. Source: FR-15 ("Danh mục: bắt buộc, phải chọn từ danh sách có sẵn"). Representative case: `C-020`.

## Tái hiện thật

1. Đọc danh sách danh mục từ `GET /api/categories`; tạo sản phẩm `target` và `control`. Mọi request có `X-Student-Id: 23120355`.
2. Gọi `PUT /api/products/{target.id}` với `category_id` không tồn tại (`maxId + 9999` ở `C-020`), `0` (`C-021`), thiếu/`null` (`C-022`/`C-023`), `-1` (HUMAN `C-045`), `"abc"` (HUMAN `C-046`), hoặc danh mục vừa bị xóa (HUMAN `C-048`).
3. Gọi `GET /api/products/{target.id}` kiểm tra dữ liệu lưu.

Expected: Tất cả `category_id` không nằm trong danh sách danh mục hiện có phải bị từ chối `4xx` và `target` giữ nguyên baseline.

Actual: `PUT /api/products/:id` trả HTTP 200 và lưu nguyên `category_id` không tồn tại/đã xóa/âm/chuỗi/`null` vào DB.

## Bằng chứng

- [Actual request/response trace (C-020)](../evidence/api-c/runs/1796765725143-60ee21fb/C-020.json), credentials redacted.
- [Native Newman HTML (C-020)](../evidence/api-c/runs/1796765725143-60ee21fb/C-020.html).
- [Full 51-case run summary](../evidence/api-c/runs/1796765725143-60ee21fb/summary.json).
- Related failed cases: `C-020, C-021, C-022, C-023, C-045, C-046, C-048`.

GitHub Issue: https://github.com/vhthawng/software-testing-hw06/issues/14

## Screenshot bằng chứng (Newman Failed Tests)

![Actual C-020 Newman Failed Tests report](../evidence/api-c/runs/1796765725143-60ee21fb/C-020-report.png)

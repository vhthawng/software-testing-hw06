# API-C-004 — PUT /api/products/:id accepts empty, null, missing, and >255-character product names

Severity: Medium (input validation violation). Status: reproduced on original SUT `85af3ba`. Source: FR-15 ("Tên sản phẩm: bắt buộc, tối đa 255 ký tự"). Representative case: `C-004`.

## Tái hiện thật

1. Tạo sản phẩm `target` và `control` bằng Admin JWT. Mọi request có `X-Student-Id: 23120355`.
2. Gọi `PUT /api/products/{target.id}` với `name` dài 256 ký tự (`C-004`), `name = ""` (`C-005`), thiếu `name` (`C-007`), hoặc `name = null` (`C-008`).
3. Gọi `GET /api/products/{target.id}` kiểm tra dữ liệu đã lưu.

Expected: Mọi trường hợp vi phạm `1 <= len(name) <= 255` hoặc thiếu/`null` phải bị từ chối `4xx` và `target` giữ nguyên baseline.

Actual: `PUT /api/products/:id` trả HTTP 200 và lưu nguyên chuỗi 256 ký tự, chuỗi rỗng `""` hoặc `null` vào DB.

## Bằng chứng

- [Actual request/response trace (C-004)](../evidence/api-c/runs/1796765725143-60ee21fb/C-004.json), credentials redacted.
- [Native Newman HTML (C-004)](../evidence/api-c/runs/1796765725143-60ee21fb/C-004.html).
- [Full 51-case run summary](../evidence/api-c/runs/1796765725143-60ee21fb/summary.json).
- Related failed cases: `C-004, C-005, C-007, C-008`.

GitHub Issue: https://github.com/vhthawng/software-testing-hw06/issues/13

## Screenshot bằng chứng (Newman Failed Tests)

![Actual C-004 Newman Failed Tests report](../evidence/api-c/runs/1796765725143-60ee21fb/C-004-report.png)

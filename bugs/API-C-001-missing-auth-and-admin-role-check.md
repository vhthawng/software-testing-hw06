# API-C-001 — PUT /api/products/:id lacks JWT authentication and admin role authorization (anyone can modify products)

Severity: Critical (broken authentication & function-level authorization). Status: reproduced on original SUT `85af3ba`. Source: FR-12, SEC-02 & SEC-03 ("Tất cả API ... PUT /api/products đều phải yêu cầu Token JWT hợp lệ và role = 'admin' trong Token"). Representative case: `C-029`.

## Tái hiện thật

1. Tạo sản phẩm disposable `target` và `control` bằng Admin JWT. Mọi request có `X-Student-Id: 23120355`.
2. Gọi `PUT /api/products/{target.id}` **không có header `Authorization`** (`C-029`) hoặc bằng JWT của **User thường `role = "user"`** (`C-034`, `C-049`) với body hợp lệ đổi tên/giá sản phẩm.
3. Gọi `GET /api/products/{target.id}` kiểm tra dữ liệu lưu trong DB.

Expected: Request không có JWT, JWT sai/hết hạn hoặc JWT `role = "user"` phải bị từ chối bằng lỗi `4xx` và `target` giữ nguyên baseline.

Actual: `PUT /api/products/:id` trả HTTP 200 `{"message":"Product updated"}` và lưu thay đổi vào DB cho cả request thiếu JWT (`C-029`), JWT sai định dạng/chữ ký/hết hạn (`C-030`–`C-033`) và User thường (`C-034`, `C-049`). Tất cả thuộc cùng root cause thiếu middleware xác thực & phân quyền Admin.

## Bằng chứng

- [Actual request/response trace (C-029)](../evidence/api-c/runs/1796765725143-60ee21fb/C-029.json), credentials redacted.
- [Native Newman HTML (C-029)](../evidence/api-c/runs/1796765725143-60ee21fb/C-029.html).
- [Full 51-case run summary](../evidence/api-c/runs/1796765725143-60ee21fb/summary.json).
- Related failed cases: `C-029, C-030, C-031, C-032, C-033, C-034, C-043, C-049`.

GitHub Issue: https://github.com/vhthawng/software-testing-hw06/issues/10

## Screenshot bằng chứng (Newman Failed Tests)

![Actual C-029 Newman Failed Tests report](../evidence/api-c/runs/1796765725143-60ee21fb/C-029-report.png)

# API-B-003 — PUT /api/admin/orders/:id/status lacks admin role check (regular user can change order status)

Severity: High (broken function-level authorization). Status: reproduced on original SUT `85af3ba`. Source: FR-12 & SEC-03 ("API Admin phải kiểm tra role = 'admin' trong Token, không chỉ kiểm tra sự tồn tại của Token"). Representative case: `B-030`.

## Tái hiện thật

1. Đăng nhập actor A (`role = "user"`), tạo đơn hàng mới qua `POST /api/checkout` (xác nhận `status = "pending"`). Mọi request có `X-Student-Id: 23120355`.
2. Dùng JWT hợp lệ của chính user thường A gọi `PUT /api/admin/orders/:id/status` với body `{"status": "confirmed"}`.
3. Gọi `GET /api/orders/:id` để kiểm tra trạng thái lưu trong DB.

Expected: API phải từ chối user thường bằng mã lỗi client `4xx` và trạng thái đơn hàng phải giữ nguyên `pending`.

Actual: `PUT /api/admin/orders/:id/status` trả HTTP 200 `{"message":"Order status updated"}` và `GET /api/orders/:id` xác nhận trạng thái đã đổi thành `confirmed` dù caller có `role = "user"`.

## Bằng chứng

- [Actual request/response trace (B-030)](../evidence/api-b/runs/1796764056746-6168fe43/B-030.json), credentials redacted.
- [Native Newman HTML (B-030)](../evidence/api-b/runs/1796764056746-6168fe43/B-030.html).
- [Full 52-case run summary](../evidence/api-b/runs/1796764056746-6168fe43/summary.json).
- Related failed cases: `B-030` (nhóm cùng root cause, không cộng dồn số bug).

GitHub Issue: https://github.com/vhthawng/software-testing-hw06/issues/5

## Screenshot bằng chứng (Newman Failed Tests)

![Actual B-030 Newman Failed Tests report](../evidence/api-b/runs/1796764056746-6168fe43/B-030-report.png)

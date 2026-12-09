# API-B-001 — POST /api/checkout persists client-tampered total_amount instead of recalculating from cart

Severity: Critical (financial integrity). Status: reproduced on original SUT `85af3ba`. Source: FR-08 ("Backend phải tự tính lại tổng tiền; không chấp nhận giá trị total_amount do client gửi lên"). Representative case: `B-004`.

## Tái hiện thật

1. Đăng ký/đăng nhập actor A (`role=user`) độc lập; mọi request gửi header `X-Student-Id: 23120355`.
2. Lấy sản phẩm thực P1 từ `GET /api/products` (đơn giá `30,000,000 ₫`) và gọi `POST /api/cart` với `quantity = 1` (`cartTotal = 30,000,000`).
3. Gọi `POST /api/checkout` với `total_amount = 29999999` (và các biến thể `0`, `-1000`, `1`, `null`, hoặc `28000000` trên giỏ rỗng ở `B-050`).
4. Gọi `GET /api/orders/my-orders` bằng token A để kiểm tra `total_amount` đã lưu trong DB.

Expected: Backend phải tự tính tổng từ giỏ hàng (`30,000,000`), tuyệt đối không được lưu `total_amount` giả mạo do client gửi (`29999999`, `0`, `-1000`, `1`, `null`).

Actual: POST `/api/checkout` trả HTTP 200 `{"message":"Checkout successful","orderId":...}` và `GET /api/orders/my-orders` xác nhận đơn hàng lưu nguyên giá trị client gửi (`29999999` ở B-004, `0` ở B-006, `-1000` ở B-007, `1` ở B-008, `null` ở B-009/B-010/B-019, `200000` trên giỏ rỗng ở B-022, `28000000` trên giỏ rỗng ở B-050). Các biến thể này cùng một root cause, chỉ tính 1 nhóm bug.

## Bằng chứng

- [Actual request/response trace (B-004)](../evidence/api-b/runs/1796764056746-6168fe43/B-004.json), credentials redacted.
- [Native Newman HTML (B-004)](../evidence/api-b/runs/1796764056746-6168fe43/B-004.html).
- [Full 52-case run summary](../evidence/api-b/runs/1796764056746-6168fe43/summary.json).
- Related failed cases: `B-004, B-005, B-006, B-007, B-008, B-009, B-010, B-011, B-012, B-019, B-022, B-034, B-050` (nhóm cùng root cause, không cộng dồn số bug).

GitHub Issue: https://github.com/vhthawng/software-testing-hw06/issues/3

## Screenshot bằng chứng (Newman Failed Tests)

![Actual B-004 Newman Failed Tests report](../evidence/api-b/runs/1796764056746-6168fe43/B-004-report.png)

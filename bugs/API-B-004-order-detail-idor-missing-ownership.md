# API-B-004 — GET /api/orders/:id exposes any user order without authentication or ownership check (IDOR)

Severity: High (broken object-level authorization / IDOR). Status: reproduced on original SUT `85af3ba`. Source: FR-11 ("Người dùng chỉ xem được đơn hàng của chính mình") & SEC-02. Representative case: `B-029`.

## Tái hiện thật

1. Chuẩn bị 2 actor độc lập A và B (đều `role = "user"`), mỗi người có giỏ hàng riêng. Mọi request có `X-Student-Id: 23120355`.
2. Actor A gọi `POST /api/checkout` tạo đơn hàng `orderA.id`.
3. Actor B dùng JWT của B gọi `GET /api/orders/{orderA.id}`.

Expected: Actor B phải bị từ chối xem chi tiết đơn hàng của A (`4xx`, không trả 2xx kèm dữ liệu đơn A).

Actual: `GET /api/orders/{orderA.id}` trả HTTP 200 kèm toàn bộ thông tin đơn hàng của Actor A (bao gồm `user_id`, `total_amount`, `shipping_address`, `status`). Lưu ý: `GET /api/orders/my-orders` và `PUT /api/orders/:id/cancel` vẫn từ chối B đúng (404), xác nhận lỗi nằm đích danh ở `GET /api/orders/:id`.

## Bằng chứng

- [Actual request/response trace (B-029)](../evidence/api-b/runs/1796764056746-6168fe43/B-029.json), credentials redacted.
- [Native Newman HTML (B-029)](../evidence/api-b/runs/1796764056746-6168fe43/B-029.html).
- [Full 52-case run summary](../evidence/api-b/runs/1796764056746-6168fe43/summary.json).
- Related failed cases: `B-029` (nhóm cùng root cause, không cộng dồn số bug).

GitHub Issue: https://github.com/vhthawng/software-testing-hw06/issues/6

## Screenshot bằng chứng (Newman Failed Tests)

![Actual B-029 Newman Failed Tests report](../evidence/api-b/runs/1796764056746-6168fe43/B-029-report.png)

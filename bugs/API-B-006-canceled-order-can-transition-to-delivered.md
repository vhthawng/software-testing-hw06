# API-B-006 — PUT /api/admin/orders/:id/status allows transitioning from final state canceled to delivered

Severity: Medium (order state machine final-state violation). Status: reproduced on original SUT `85af3ba`. Source: FR-10 ("Trạng thái delivered và canceled là trạng thái kết thúc — không được phép chuyển sang bất kỳ trạng thái nào khác"). Representative case: `B-041`.

## Tái hiện thật

1. Actor A tạo đơn hàng từ `POST /api/checkout`, chuyển hợp lệ sang `canceled` và `GET /api/orders/:id` xác nhận `status = "canceled"`. Mọi request có `X-Student-Id: 23120355`.
2. Admin gọi `PUT /api/admin/orders/:id/status` với `{"status": "confirmed"}` (được từ chối 400 đúng như kỳ vọng).
3. Admin tiếp tục gọi `PUT /api/admin/orders/:id/status` với `{"status": "delivered"}`.
4. Gọi `GET /api/orders/:id` kiểm tra trạng thái lưu.

Expected: Chuyển đổi từ trạng thái kết thúc `canceled` sang `delivered` phải bị từ chối `4xx` kèm thông báo lỗi và trạng thái giữ nguyên `canceled`.

Actual: `PUT /api/admin/orders/:id/status` với `{"status": "delivered"}` trả HTTP 200 `{"message":"Order status updated"}` và `GET /api/orders/:id` xác nhận trạng thái bị đổi từ `canceled` sang `delivered`.

## Bằng chứng

- [Actual request/response trace (B-041)](../evidence/api-b/runs/1796764056746-6168fe43/B-041.json), credentials redacted.
- [Native Newman HTML (B-041)](../evidence/api-b/runs/1796764056746-6168fe43/B-041.html).
- [Full 52-case run summary](../evidence/api-b/runs/1796764056746-6168fe43/summary.json).
- Related failed cases: `B-041` (nhóm cùng root cause, không cộng dồn số bug).

GitHub Issue: https://github.com/vhthawng/software-testing-hw06/issues/8

## Screenshot bằng chứng (Newman Failed Tests)

![Actual B-041 Newman Failed Tests report](../evidence/api-b/runs/1796764056746-6168fe43/B-041-report.png)

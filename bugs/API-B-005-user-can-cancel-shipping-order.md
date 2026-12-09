# API-B-005 — PUT /api/orders/:id/cancel allows regular user to cancel an order in shipping state

Severity: Medium (order state machine violation). Status: reproduced on original SUT `85af3ba`. Source: FR-10 & FR-20 ("Khi đơn hàng đã ở trạng thái shipping, User không được phép tự hủy"). Representative case: `B-039`.

## Tái hiện thật

1. Actor A tạo đơn hàng từ `POST /api/checkout` (`pending`); Admin chuyển hợp lệ `pending → confirmed → shipping` và `GET /api/orders/:id` xác nhận `status = "shipping"`. Mọi request có `X-Student-Id: 23120355`.
2. Actor A gọi `PUT /api/orders/:id/cancel` bằng JWT của A.
3. Gọi `GET /api/orders/:id` kiểm tra trạng thái lưu.

Expected: Request phải bị từ chối bằng lỗi `4xx` kèm thông báo lỗi phù hợp và trạng thái đơn hàng phải giữ nguyên `shipping`.

Actual: `PUT /api/orders/:id/cancel` trả HTTP 200 `{"message":"Order canceled successfully"}` và `GET /api/orders/:id` xác nhận đơn hàng đã bị đổi sang `canceled`.

## Bằng chứng

- [Actual request/response trace (B-039)](../evidence/api-b/runs/1796764056746-6168fe43/B-039.json), credentials redacted.
- [Native Newman HTML (B-039)](../evidence/api-b/runs/1796764056746-6168fe43/B-039.html).
- [Full 52-case run summary](../evidence/api-b/runs/1796764056746-6168fe43/summary.json).
- Related failed cases: `B-039` (nhóm cùng root cause, không cộng dồn số bug).

GitHub Issue: https://github.com/vhthawng/software-testing-hw06/issues/7

## Screenshot bằng chứng (Newman Failed Tests)

![Actual B-039 Newman Failed Tests report](../evidence/api-b/runs/1796764056746-6168fe43/B-039-report.png)

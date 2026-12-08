# API-B (`POST /api/checkout`) — Sau Human Audit và Human Extension

Đã ghi nhận đầy đủ human audit cho 46 case AI: **20 VALID, 0 INVALID, 26 INCOMPLETE**. Đã tích hợp **6 case HUMAN `B-047`–`B-052`** kèm lý do AI bỏ sót. Tổng **52 case** (tất cả `Not Run`), chưa gọi HTTP và chưa commit.

## Đã áp dụng

- Giữ nguyên nguyên văn verdict/lý do của SV trong [student-feedback.json](../api-tests/API-B/student-feedback.json); giữ `origin = AI` cho case AI được sửa và **không tự nâng nhãn `INCOMPLETE` sang `VALID`**.
- Áp dụng toàn bộ đề xuất sửa cụ thể trên 17 case AI:
  - `B-009`–`B-012`: bổ sung assertion tính nhất quán đơn hàng/giỏ hàng (giữ `GAP-B-05`).
  - `B-019`, `B-020`, `B-034`: bổ sung bất biến FR-08 (tổng tiền khớp giỏ hàng / không tạo đơn mang tổng giỏ cũ khi replay).
  - `B-021`: bổ sung bước `GET /api/cart` xác minh giá lưu trong giỏ trước checkout.
  - `B-026`: chuẩn bị giỏ B và xác minh cả đơn hàng lẫn giỏ hàng B không thay đổi.
  - `B-029`: nâng cấp kiểm tra giỏ B sang so sánh chính xác `product_id, quantity, price` và thêm kiểm tra response hủy đơn trái phép.
  - `B-031`: bổ sung `GET /api/cart` của B và kiểm tra response checkout không rò rỉ dữ liệu B.
  - `B-039`–`B-043`: bổ sung bước `delivered → confirmed` còn thiếu ở `B-040` và siết error assertions `4xx` (loại trừ 500) + thông báo lỗi theo FR-10 cho mọi invalid transition.
  - `B-046`: bổ sung kiểm tra từ chối xác thực theo SEC-02 bên cạnh quan sát schema `GAP-B-01`.
- Giữ nguyên các gap còn mở (`B-013`–`B-018`, `B-032`, `B-044`, `B-045`) — không tự bịa quy tắc.
- Tích hợp 6 case HUMAN (`B-047`–`B-052`, `origin = HUMAN`): đủ fixture độc lập, snapshot trước/sau và `X-Student-Id: 23120355`. Ghi rõ `GAP-B-13` (`B-048`) và `GAP-B-14` (`B-049`) là kỳ vọng/risk oracle cần xác nhận.
- **Tính lại coverage matrix trung thực:** tập AI ban đầu thực tế chỉ phủ **42/46** nghĩa vụ khả thi (bỏ sót `TR-05-ADMIN`, `shipping→pending`, `FR-07 cart merge`, `SC-COMBO-1`); sau khi tích hợp `B-047`–`B-052`, `B-ORDER-INIT` và `B-CART-CLEAR` chuyển trung thực sang `PARTIAL` do `GAP-B-13`/`GAP-B-14`.
- `tools/validate-generator-design.mjs` đối chiếu `previous = before-human-audit-bundle.json` đạt **0 lỗi**.

## Tài liệu để xem

| Tài liệu | Nội dung |
|---|---|
| [Human audit đã điền](../api-tests/API-B/human-review.md) | 20 VALID / 0 INVALID / 26 INCOMPLETE + 6 case HUMAN |
| [52 case hiện tại](../api-tests/API-B/test-cases.md) | Đầy đủ steps, assertions, origin, human verdict |
| [Coverage tính lại](../api-tests/API-B/coverage-matrix.md) | So sánh AI-only vs sau human extension; 46/46 feasible, 13 UNKNOWN |
| [Gaps cập nhật](../api-tests/API-B/unresolved-questions.md) | 14 gaps/method decisions còn mở |
| [Validation](../api-tests/API-B/human-integration-validation.json) | Kết quả kiểm chứng cấu trúc 0 lỗi |

## Bước tiếp theo

1. Nếu bạn đồng ý, tôi sẽ tách và đẩy riêng 4 commit theo mốc §12: `API-B analysis`, `API-B generation`, `API-B human-audit`, `API-B human-extension` (giữ lịch sử sạch từ các snapshot đã lưu).
2. Sau đó tiến hành **chặng Execute API-B** (dựng collection Postman v2.1 + runner cô lập cho 52 case, chạy Newman thật trên SUT gốc `85af3ba`, lưu HTML/JSON traces và phân loại bug thật).

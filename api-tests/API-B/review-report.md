# AI Self-Review Report — API-B (`POST /api/checkout`)

- **Run ID:** `HW06-API-B-design-v1`
- **Số vòng sửa thực hiện:** 1 / tối đa 2 (`max_revisions = 2`). Dừng sau vòng 1 vì không còn finding có thể xử lý từ nguồn đặc tả hiện tại; các mục còn mở đều là spec gaps đã ghi rõ.
- **Trạng thái xuất:** `PARTIAL` (do còn 12 spec gaps / method decisions mở; đạt 100% nghĩa vụ `FEASIBLE` trong phạm vi).
- **Validator tự động (`tools/validate-generator-design.mjs`):** Initial draft `0 errors`; Revised bundle đối chiếu `previous = initial`: **`0 errors`** (xem [validation.json](validation.json)).

## Findings và xử lý ở Vòng 1

| Finding ID | Nhóm kiểm tra | Mức độ | Đối tượng | Nội dung phát hiện | Hành động đã sửa | Trạng thái |
|---|---|---|---|---|---|---|
| `F-B-01` | Model / Coverage (State Transition) | Medium | `B-042`, `B-043`, `B-044` | Bản đầu gộp skip transitions và backward transitions vào chung 1 case `B-042`, đồng thời thiếu probe riêng cho chuyển đổi mơ hồ Admin `shipping→canceled` (`GAP-B-06`). | Tách `B-042` (skip) và `B-043` (backward) thành 2 case cô lập; bổ sung `B-044` khảo sát `GAP-B-06`. | RESOLVED |
| `F-B-02` | Source / Oracle (Domain/Risk) | Medium | `B-009`–`B-012` | Các case `total_amount` thiếu/null/chuỗi/số lẻ ở bản đầu chỉ có assertion `OBSERVATION`, bỏ qua bất biến tường minh của FR-08 rằng nếu đơn được tạo thì `persisted total_amount` vẫn phải bằng `cartTotal`. | Bổ sung assertion `AS2` có oracle `OR-B-SERVER-TOTAL` cho `B-009`–`B-012`, đồng thời giữ nguyên `NEEDS_CLARIFICATION` cho chính sách accept/reject (`GAP-B-05`). | RESOLVED |
| `F-B-03` | Coverage (Decision Table & Security) | Medium | `B-022`, `sec:sql_parameterized_proof` | Bản đầu thiếu case phủ `DT-R4` (giỏ trống + client gửi `total_amount=200000`) và chưa tách nghĩa vụ `UNKNOWN` cho chứng minh parameterization nội bộ của `SEC-05`. | Bổ sung `B-022` phủ `DT-R4` và thêm nghĩa vụ `sec:sql_parameterized_proof` (`UNKNOWN`) vào `obligations-current.json` mà không xóa nghĩa vụ cũ. | RESOLVED |

## Giới hạn còn mở (không tự bịa quy tắc)

- Response schema/HTTP status chính thức (`GAP-B-01`), empty-cart policy (`GAP-B-02`), accept-vs-reject khi sai `total_amount` (`GAP-B-03`), constraints của `shipping_address` (`GAP-B-04`) và `total_amount` type/presence (`GAP-B-05`), Admin cancel khi `shipping` (`GAP-B-06`), replay/idempotency (`GAP-B-07`), quyền uy giá cart vs DB (`GAP-B-08`), ranh giới coupon (`GAP-B-09`), JWT TTL (`GAP-B-10`), và giới hạn black-box của `SEC-05`/`SEC-04` (`GAP-B-11`/`GAP-B-12`).
- **Chưa có human verdict (`human_review.verdict = null` cho toàn bộ 46 case); chưa thực thi API (`execution_status = Not Run`).**

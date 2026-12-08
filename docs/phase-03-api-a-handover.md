# API-A — Sau human audit và human extension

Đã ghi review đủ 42 case AI: **25 VALID, 0 INVALID, 17 INCOMPLETE**. Đã tích hợp **6 case HUMAN A-043–A-048**, kèm lý do AI bỏ sót. Tổng 48 case, tất cả Not Run. API-B/C chưa bắt đầu; SV đã ủy quyền AI commit/push riêng các chặng API-A; SHA thực tế theo Git history. Các commit được tạo ở thời điểm bàn giao từ snapshots từng chặng, không backdate.

## Đã áp dụng

- Giữ nguyên verdict/lý do của SV, không đổi origin AI khi HUMAN yêu cầu sửa.
- A-014 đổi phone thành `0٩١٢٣٤٥٦٧٨`: đầu ASCII `0`, phần sau Unicode digits. Policy Unicode vẫn chưa được xác nhận.
- A-029 có fixture expired đúng chữ ký trong `.local/expired-token.private.json`. [Metadata bằng chứng](../evidence/api-a/expired-token-fixture.json) chỉ xác minh offline, không gọi API hoặc sửa SUT. Token/key không được công khai. Chưa chứng minh server reject token.
- Không tự nâng 17 INCOMPLETE thành VALID. Type/null/missing/empty, max length, partial update, email API và response schema vẫn là gaps; không tự biến đề xuất làm rõ thành business rule đã xác nhận.
- A-043 positive ownership B; A-044 thiếu JWT + phone sai; A-045 invalid→valid; A-046 cùng PUT lặp lại; A-047 role=admin + user_id=B; A-048 phone sai + role=admin. Hai scenario cũ được supersede và giữ archive. Giữ nguồn HUMAN và lý do bỏ sót.
- A-047 mới không đổi role A hoặc profile B; A-048 mới không lưu phone sai và không đổi role. Không tự đặt HTTP status/precedence. Cả hai được thiết kế theo FR-04/SEC-06.

## Nội dung để xem

| Tài liệu | Nội dung |
|---|---|
| [Human audit đã điền](../api-tests/API-A/human-review.md) | Verdict/lý do/đề xuất và xử lý từng case |
| [48 case hiện tại](../api-tests/API-A/test-cases.md) | Data, steps, assertions, origin, verdict |
| [Review nguyên văn](../api-tests/API-A/student-feedback.json) | Nguồn/timestamp và nội dung SV cung cấp |
| [6 case HUMAN](../api-tests/API-A/human-extension.json) | Scenarios, expected có điều kiện và lý do AI bỏ sót |
| [Coverage cập nhật](../api-tests/API-A/coverage-matrix.md) | Decision Table hiện chọn 5/8; state sequences mở rộng; gap SEC-05/schema giữ rõ |
| [Gaps](../api-tests/API-A/unresolved-questions.md) | Phần chưa đủ oracle, không tự đặt limits/status/schema |

Không cần audit lại toàn bộ 42 case hoặc duyệt từng helper script. Bản trước/sau và history đều được giữ. Riêng case INCOMPLETE đã sửa chỉ được đổi verdict khi có phản hồi thật của SV.

## Giới hạn trước execution

AI readiness hiện 32 READY, 16 NEEDS_CLARIFICATION. Trong 32 READY có A-029 vẫn giữ human INCOMPLETE sau sửa fixture. Tập chưa cần đánh giá lại gồm 25 AI đã VALID và 6 case HUMAN có oracle rõ. Đây không phải số case đã pass.

Chưa chạy HTTP, tạo collection/Newman results, CI hoặc bug Issues. Khi execution phải khai báo scope/exclusions và giữ gap/incomplete trong coverage, không âm thầm loại case hoặc nhận full suite đạt. Giữ commit riêng analysis → generation → human audit → extension → execution; thao tác Git khi được giao.

## Review lần hai

A-011 thêm invariant FR-04 độc lập với type/coercion; A-014 vẫn ASCII prefix 0 và Unicode gap. A-024–029 kiểm tra auth denial trên response và side effects. A-036/037 chỉ side effect. A-038 thêm email-unchanged oracle DERIVED, vẫn INCOMPLETE. A-041/042 vẫn thiếu contract. Decision combinations hiện chọn 6/8, không full coverage. Không cần audit lại 25 case đã chấp nhận; verdict cũ không tự đổi.

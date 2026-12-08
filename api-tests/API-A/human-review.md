# API-A — Human audit theo §6.2

Bạn điền từng case: VALID / INVALID / INCOMPLETE, lý do/nguồn và sửa nếu cần. AI readiness khác human verdict; probe chưa có oracle không trở thành bug hay coverage đã chứng minh. Nếu chốt gap, ghi rõ đó là quyết định mới, không giả thành nguồn đặc tả cũ.

| Case chi tiết | Mục tiêu | AI readiness | Verdict của bạn | Lý do / nguồn | Sửa / quyết định |
|---|---|---|---|---|---|
| [A-001](test-cases.md#a-001) | Cập nhật đồng thời ba field nominal tiếng Việt | READY |  |  |  |
| [A-002](test-cases.md#a-002) | Phone 9 chữ số — ngoài biên | READY |  |  |  |
| [A-003](test-cases.md#a-003) | Phone 10 chữ số — đúng biên | READY |  |  |  |
| [A-004](test-cases.md#a-004) | Phone 11 chữ số — đúng biên | READY |  |  |  |
| [A-005](test-cases.md#a-005) | Phone 12 chữ số — ngoài biên | READY |  |  |  |
| [A-006](test-cases.md#a-006) | Phone — 10 chữ số nhưng không bắt đầu 0 | READY |  |  |  |
| [A-007](test-cases.md#a-007) | Phone — Có chữ cái | READY |  |  |  |
| [A-008](test-cases.md#a-008) | Phone — Có gạch ngang | READY |  |  |  |
| [A-009](test-cases.md#a-009) | Phone — Có khoảng trắng nội bộ | READY |  |  |  |
| [A-010](test-cases.md#a-010) | Phone — Có dấu cộng | READY |  |  |  |
| [A-011](test-cases.md#a-011) | phone — number | NEEDS_CLARIFICATION |  |  |  |
| [A-012](test-cases.md#a-012) | phone — null | NEEDS_CLARIFICATION |  |  |  |
| [A-013](test-cases.md#a-013) | phone — missing | NEEDS_CLARIFICATION |  |  |  |
| [A-014](test-cases.md#a-014) | phone — Unicode digits | NEEDS_CLARIFICATION |  |  |  |
| [A-015](test-cases.md#a-015) | name — empty | NEEDS_CLARIFICATION |  |  |  |
| [A-016](test-cases.md#a-016) | name — null | NEEDS_CLARIFICATION |  |  |  |
| [A-017](test-cases.md#a-017) | name — missing | NEEDS_CLARIFICATION |  |  |  |
| [A-018](test-cases.md#a-018) | name — object | NEEDS_CLARIFICATION |  |  |  |
| [A-019](test-cases.md#a-019) | name — 1024 ký tự, probe giới hạn | NEEDS_CLARIFICATION |  |  |  |
| [A-020](test-cases.md#a-020) | shipping_address — empty | NEEDS_CLARIFICATION |  |  |  |
| [A-021](test-cases.md#a-021) | shipping_address — null | NEEDS_CLARIFICATION |  |  |  |
| [A-022](test-cases.md#a-022) | shipping_address — missing | NEEDS_CLARIFICATION |  |  |  |
| [A-023](test-cases.md#a-023) | Body object rỗng | NEEDS_CLARIFICATION |  |  |  |
| [A-024](test-cases.md#a-024) | Thiếu Authorization | READY |  |  |  |
| [A-025](test-cases.md#a-025) | Bearer không token | READY |  |  |  |
| [A-026](test-cases.md#a-026) | JWT sai cấu trúc | READY |  |  |  |
| [A-027](test-cases.md#a-027) | JWT thay chữ ký | READY |  |  |  |
| [A-028](test-cases.md#a-028) | JWT sửa sub sang B nhưng không ký lại | READY |  |  |  |
| [A-029](test-cases.md#a-029) | JWT expired đúng chữ ký — cần fixture | BLOCKED |  |  |  |
| [A-030](test-cases.md#a-030) | Client gửi role=admin | READY |  |  |  |
| [A-031](test-cases.md#a-031) | Client gửi role=superuser | READY |  |  |  |
| [A-032](test-cases.md#a-032) | Client gửi role=None | READY |  |  |  |
| [A-033](test-cases.md#a-033) | IDOR extra id=B | READY |  |  |  |
| [A-034](test-cases.md#a-034) | IDOR extra user_id=B | READY |  |  |  |
| [A-035](test-cases.md#a-035) | IDOR query id=B | READY |  |  |  |
| [A-036](test-cases.md#a-036) | SQL literal giới hạn tại name | READY |  |  |  |
| [A-037](test-cases.md#a-037) | SQL literal giới hạn tại shipping_address | READY |  |  |  |
| [A-038](test-cases.md#a-038) | Email extra khác baseline — policy API chưa rõ | NEEDS_CLARIFICATION |  |  |  |
| [A-039](test-cases.md#a-039) | Hai cập nhật hợp lệ liên tiếp, kiểm tra từng bước | READY |  |  |  |
| [A-040](test-cases.md#a-040) | Sau update hợp lệ, phone sai không được lưu | READY |  |  |  |
| [A-041](test-cases.md#a-041) | Response success — ghi contract gap | NEEDS_CLARIFICATION |  |  |  |
| [A-042](test-cases.md#a-042) | Response phone-invalid — ghi error-contract gap | NEEDS_CLARIFICATION |  |  |  |

Sau audit, bạn tự nghĩ ≥5 case mới chưa có trong snapshot AI và giải thích AI bỏ sót. AI không tạo ý tưởng thay bạn dưới nhãn HUMAN.

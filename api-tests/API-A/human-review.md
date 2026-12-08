# Human audit API-A đã ghi nhận

25 VALID, 0 INVALID, 17 INCOMPLETE trên 42 case AI. Giữ nguyên nguồn/lý do của SV. Không tự nâng verdict sau bản sửa; không coi 6 case HUMAN là 6 case AI đã được review thêm.

| Case | Verdict SV | Lý do | Đề xuất sửa | Xử lý hiện tại |
|---|---|---|---|---|
| [A-001](test-cases.md#a-001) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-002](test-cases.md#a-002) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-003](test-cases.md#a-003) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-004](test-cases.md#a-004) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-005](test-cases.md#a-005) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-006](test-cases.md#a-006) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-007](test-cases.md#a-007) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-008](test-cases.md#a-008) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-009](test-cases.md#a-009) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-010](test-cases.md#a-010) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-011](test-cases.md#a-011) | INCOMPLETE | Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone. | Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII `0` để cô lập điều kiện Unicode digits. | Giữ gap, không tự bịa quy tắc |
| [A-012](test-cases.md#a-012) | INCOMPLETE | Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone. | Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII `0` để cô lập điều kiện Unicode digits. | Giữ gap, không tự bịa quy tắc |
| [A-013](test-cases.md#a-013) | INCOMPLETE | Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone. | Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII `0` để cô lập điều kiện Unicode digits. | Giữ gap, không tự bịa quy tắc |
| [A-014](test-cases.md#a-014) | INCOMPLETE | Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone. | Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII `0` để cô lập điều kiện Unicode digits. | Đã đổi prefix ASCII 0; policy còn gap |
| [A-015](test-cases.md#a-015) | INCOMPLETE | Thiếu quy định về empty, null, missing và kiểu dữ liệu của name. | Làm rõ input constraints và expected results. | Giữ gap, không tự bịa quy tắc |
| [A-016](test-cases.md#a-016) | INCOMPLETE | Thiếu quy định về empty, null, missing và kiểu dữ liệu của name. | Làm rõ input constraints và expected results. | Giữ gap, không tự bịa quy tắc |
| [A-017](test-cases.md#a-017) | INCOMPLETE | Thiếu quy định về empty, null, missing và kiểu dữ liệu của name. | Làm rõ input constraints và expected results. | Giữ gap, không tự bịa quy tắc |
| [A-018](test-cases.md#a-018) | INCOMPLETE | Thiếu quy định về empty, null, missing và kiểu dữ liệu của name. | Làm rõ input constraints và expected results. | Giữ gap, không tự bịa quy tắc |
| [A-019](test-cases.md#a-019) | INCOMPLETE | Chưa xác định giới hạn độ dài của name. | Xác định max length và áp dụng BVA. | Giữ gap, không tự bịa quy tắc |
| [A-020](test-cases.md#a-020) | INCOMPLETE | Thiếu quy định về empty, null, missing của shipping_address và body rỗng. | Làm rõ required/optional fields và hành vi partial update. | Giữ gap, không tự bịa quy tắc |
| [A-021](test-cases.md#a-021) | INCOMPLETE | Thiếu quy định về empty, null, missing của shipping_address và body rỗng. | Làm rõ required/optional fields và hành vi partial update. | Giữ gap, không tự bịa quy tắc |
| [A-022](test-cases.md#a-022) | INCOMPLETE | Thiếu quy định về empty, null, missing của shipping_address và body rỗng. | Làm rõ required/optional fields và hành vi partial update. | Giữ gap, không tự bịa quy tắc |
| [A-023](test-cases.md#a-023) | INCOMPLETE | Thiếu quy định về empty, null, missing của shipping_address và body rỗng. | Làm rõ required/optional fields và hành vi partial update. | Giữ gap, không tự bịa quy tắc |
| [A-024](test-cases.md#a-024) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-025](test-cases.md#a-025) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-026](test-cases.md#a-026) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-027](test-cases.md#a-027) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-028](test-cases.md#a-028) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-029](test-cases.md#a-029) | INCOMPLETE | Thiếu fixture JWT hết hạn có chữ ký hợp lệ. | Chuẩn bị expired token. | Fixture expired chuẩn bị offline; chưa thực thi/đánh giá lại |
| [A-030](test-cases.md#a-030) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-031](test-cases.md#a-031) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-032](test-cases.md#a-032) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-033](test-cases.md#a-033) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-034](test-cases.md#a-034) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-035](test-cases.md#a-035) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-036](test-cases.md#a-036) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-037](test-cases.md#a-037) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-038](test-cases.md#a-038) | INCOMPLETE | Chưa xác định API có cho phép cập nhật email không. | Xác nhận business rule và bổ sung assertion. | Giữ gap, không tự bịa quy tắc |
| [A-039](test-cases.md#a-039) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-040](test-cases.md#a-040) | VALID | Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [A-041](test-cases.md#a-041) | INCOMPLETE | Thiếu success/error response schema và expected HTTP status. | Bổ sung contract và schema assertions. | Giữ gap, không tự bịa quy tắc |
| [A-042](test-cases.md#a-042) | INCOMPLETE | Thiếu success/error response schema và expected HTTP status. | Bổ sung contract và schema assertions. | Giữ gap, không tự bịa quy tắc |

## Case HUMAN tự bổ sung

- [A-043](test-cases.md#a-043): Cập nhật profile bằng token B. — Tập trung vào negative authorization, bỏ qua positive ownership.
- [A-044](test-cases.md#a-044): Đồng thời thiếu JWT và phone sai định dạng. — Bỏ qua tổ hợp nhiều điều kiện không hợp lệ.
- [A-045](test-cases.md#a-045): Cập nhật không hợp lệ, sau đó cập nhật hợp lệ. — Chưa xét khả năng phục hồi sau rejection.
- [A-046](test-cases.md#a-046): Gửi cùng request PUT hợp lệ hai lần. — Chưa xét tính idempotency của dữ liệu profile.
- [A-047](test-cases.md#a-047): Phone chứa khoảng trắng cuối chuỗi. — Chỉ xét khoảng trắng nội bộ, bỏ qua normalization.
- [A-048](test-cases.md#a-048): Name chứa dấu nháy đơn, ví dụ O’Connor. — Tập trung vào SQL injection, bỏ qua ký tự đặc biệt trong dữ liệu thông thường.

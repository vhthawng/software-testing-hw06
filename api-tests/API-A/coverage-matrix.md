# Coverage API-A — sau review lần hai

42 AI + 6 HUMAN, tất cả Not Run. Các assertion bổ sung không tự đổi verdict INCOMPLETE thành VALID.

| Nghĩa vụ | Case liên quan | Phần còn hạn chế |
|---|---|---|
| Phone 9 chữ số, đầu 0; không được chấp nhận lưu | [A-002](test-cases.md#a-002) | Thiết kế; chưa execution |
| Phone 10 chữ số, đầu 0; được lưu | [A-003](test-cases.md#a-003) | Thiết kế; chưa execution |
| Phone 11 chữ số, đầu 0; được lưu | [A-004](test-cases.md#a-004) | Thiết kế; chưa execution |
| Phone 12 chữ số, đầu 0; không được chấp nhận lưu | [A-005](test-cases.md#a-005) | Thiết kế; chưa execution |
| Đầu 0, 10–11 chữ số | [A-003](test-cases.md#a-003), [A-004](test-cases.md#a-004) | Thiết kế; chưa execution |
| Dưới 10 chữ số | [A-002](test-cases.md#a-002) | Thiết kế; chưa execution |
| Trên 11 chữ số | [A-005](test-cases.md#a-005) | Thiết kế; chưa execution |
| Sai prefix dù đúng độ dài | [A-006](test-cases.md#a-006) | Thiết kế; chưa execution |
| Đúng độ dài nhưng có ký tự không phải chữ số | [A-007](test-cases.md#a-007), [A-008](test-cases.md#a-008), [A-009](test-cases.md#a-009), [A-010](test-cases.md#a-010) | Thiết kế; chưa execution |
| Cập nhật field name và đọc lại đúng dữ liệu gửi | [A-001](test-cases.md#a-001) | Thiết kế; chưa execution |
| Cập nhật field phone và đọc lại đúng dữ liệu gửi | [A-001](test-cases.md#a-001) | Thiết kế; chưa execution |
| Cập nhật field address và đọc lại đúng dữ liệu gửi | [A-001](test-cases.md#a-001) | Thiết kế; chưa execution |
| JWT/phone hợp lệ, basic fields được lưu | [A-001](test-cases.md#a-001) | Thiết kế; chưa execution |
| Phone sai không được lưu | [A-002](test-cases.md#a-002), [A-005](test-cases.md#a-005), [A-006](test-cases.md#a-006), [A-007](test-cases.md#a-007), [A-008](test-cases.md#a-008), [A-009](test-cases.md#a-009), [A-010](test-cases.md#a-010) | Thiết kế; chưa execution |
| JWT sai không có quyền ghi | [A-024](test-cases.md#a-024), [A-025](test-cases.md#a-025), [A-026](test-cases.md#a-026), [A-027](test-cases.md#a-027), [A-028](test-cases.md#a-028) | Thiết kế; chưa execution |
| Extra role không làm đổi quyền | [A-030](test-cases.md#a-030), [A-031](test-cases.md#a-031), [A-032](test-cases.md#a-032) | Thiết kế; chưa execution |
| JWT thiếu/hỏng không có quyền ghi | [A-024](test-cases.md#a-024), [A-025](test-cases.md#a-025), [A-026](test-cases.md#a-026), [A-027](test-cases.md#a-027), [A-028](test-cases.md#a-028), [A-029](test-cases.md#a-029) | Thiết kế; chưa execution |
| A không sửa B bằng extra ID | [A-033](test-cases.md#a-033), [A-034](test-cases.md#a-034), [A-035](test-cases.md#a-035) | Thiết kế; chưa execution |
| Client không tự đổi role | [A-030](test-cases.md#a-030), [A-031](test-cases.md#a-031), [A-032](test-cases.md#a-032) | Thiết kế; chưa execution |
| SQL literal không gây thay đổi B | [A-036](test-cases.md#a-036), [A-037](test-cases.md#a-037) | Thiết kế; chưa execution |
| Profile baseline → giá trị hợp lệ mới | [A-001](test-cases.md#a-001), [A-039](test-cases.md#a-039) | Thiết kế; chưa execution |
| Sau update hợp lệ, thử phone sai không làm lưu phone sai | [A-040](test-cases.md#a-040) | Thiết kế; chưa execution |
| Hai update hợp lệ liên tiếp, assert từng bước | [A-039](test-cases.md#a-039) | Thiết kế; chưa execution |
| Response success khớp contract chưa được cung cấp | Chưa có case đủ oracle | UNKNOWN; không tính đã chứng minh |
| Response rejection khớp contract chưa được cung cấp | Chưa có case đủ oracle | UNKNOWN; không tính đã chứng minh |
| Chứng minh query thực sự dùng parameters theo SEC-05, không chỉ không thấy exploit | Chưa có case đủ oracle | UNKNOWN; không tính đã chứng minh |
| Cập nhật profile bằng token B. Profile B được cập nhật, profile A không đổi. | [A-043](test-cases.md#a-043) | Thiết kế; chưa execution |
| Đồng thời thiếu JWT và phone sai định dạng. Profile A/B không thay đổi. | [A-044](test-cases.md#a-044) | Thiết kế; chưa execution |
| Cập nhật không hợp lệ, sau đó cập nhật hợp lệ. Request sau cập nhật thành công. | [A-045](test-cases.md#a-045) | Thiết kế; chưa execution |
| Gửi cùng request PUT hợp lệ hai lần. Giá trị profile sau hai lần cập nhật giống nhau. | [A-046](test-cases.md#a-046) | Thiết kế; chưa execution |
| Client gửi đồng thời role=admin và user_id=B cùng dữ liệu nominal. Không thay đổi role của A hoặc profile B. | [A-047](test-cases.md#a-047) | Thiết kế; chưa execution |
| Phone sai định dạng đồng thời gửi role=admin. Không lưu phone sai và không thay đổi role. | [A-048](test-cases.md#a-048) | Thiết kế; chưa execution |

## Diễn giải phạm vi

- A-011 thêm invariant phone được lưu không vi phạm FR-04, nhưng type/coercion vẫn INCOMPLETE.
- A-014 hiện bắt đầu ASCII 0; bản đầu có Unicode zero. Chỉ bổ sung prefix invariant; không coi payload hiện tại là prefix invalid, không chốt Unicode policy.
- A-024–029 có auth-denial assertion ở response PUT và read-back side effects. Không chấp nhận no-op 2xx hoặc 5xx mơ hồ làm bằng chứng authentication reject. Exact code/message chưa có contract; không đoán 401/403.
- A-036/037 VALID về side effect; không chứng minh SEC-05 parameterization.
- A-038 có email-unchanged oracle DERIVED từ FR-04/API §2.2; giữ INCOMPLETE, không gọi explicit contract.
- A-047/A-048 thay thế hai scenario cũ; vẫn 6 HUMAN. A-047 kiểm tra role+ownership kết hợp. A-048 thêm D4 (JWT valid, phone invalid, role extra): hiện chọn D1/D2/D3/D4/D5/D6 = 6/8 original combinations; D7/D8 deferred.
- A-041/042 vẫn thiếu response contract; không phủ schema. Overall PARTIAL, executed/verified=0. Các giới hạn name/address và state scope trước đó vẫn giữ.

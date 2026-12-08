# Coverage API-A sau human audit/extension

42 AI: 25 VALID, 0 INVALID, 17 INCOMPLETE; thêm 6 HUMAN. Tất cả Not Run. Coverage thiết kế theo obligations đã chọn không phải execution hoặc toàn bộ đặc tả.

| Điều cần kiểm tra | Case | Trạng thái thiết kế |
|---|---|---|
| Phone 9 chữ số, đầu 0; không được chấp nhận lưu | [A-002](test-cases.md#a-002) | Có assertion thiết kế |
| Phone 10 chữ số, đầu 0; được lưu | [A-003](test-cases.md#a-003) | Có assertion thiết kế |
| Phone 11 chữ số, đầu 0; được lưu | [A-004](test-cases.md#a-004) | Có assertion thiết kế |
| Phone 12 chữ số, đầu 0; không được chấp nhận lưu | [A-005](test-cases.md#a-005) | Có assertion thiết kế |
| Đầu 0, 10–11 chữ số | [A-003](test-cases.md#a-003), [A-004](test-cases.md#a-004) | Có assertion thiết kế |
| Dưới 10 chữ số | [A-002](test-cases.md#a-002) | Có assertion thiết kế |
| Trên 11 chữ số | [A-005](test-cases.md#a-005) | Có assertion thiết kế |
| Sai prefix dù đúng độ dài | [A-006](test-cases.md#a-006) | Có assertion thiết kế |
| Đúng độ dài nhưng có ký tự không phải chữ số | [A-007](test-cases.md#a-007), [A-008](test-cases.md#a-008), [A-009](test-cases.md#a-009), [A-010](test-cases.md#a-010) | Có assertion thiết kế |
| Cập nhật field name và đọc lại đúng dữ liệu gửi | [A-001](test-cases.md#a-001) | Có assertion thiết kế |
| Cập nhật field phone và đọc lại đúng dữ liệu gửi | [A-001](test-cases.md#a-001) | Có assertion thiết kế |
| Cập nhật field address và đọc lại đúng dữ liệu gửi | [A-001](test-cases.md#a-001) | Có assertion thiết kế |
| JWT/phone hợp lệ, basic fields được lưu | [A-001](test-cases.md#a-001) | Có assertion thiết kế |
| Phone sai không được lưu | [A-002](test-cases.md#a-002), [A-005](test-cases.md#a-005), [A-006](test-cases.md#a-006), [A-007](test-cases.md#a-007), [A-008](test-cases.md#a-008), [A-009](test-cases.md#a-009), [A-010](test-cases.md#a-010) | Có assertion thiết kế |
| JWT sai không có quyền ghi | [A-024](test-cases.md#a-024), [A-025](test-cases.md#a-025), [A-026](test-cases.md#a-026), [A-027](test-cases.md#a-027), [A-028](test-cases.md#a-028) | Có assertion thiết kế |
| Extra role không làm đổi quyền | [A-030](test-cases.md#a-030), [A-031](test-cases.md#a-031), [A-032](test-cases.md#a-032) | Có assertion thiết kế |
| JWT thiếu/hỏng không có quyền ghi | [A-024](test-cases.md#a-024), [A-025](test-cases.md#a-025), [A-026](test-cases.md#a-026), [A-027](test-cases.md#a-027), [A-028](test-cases.md#a-028), [A-029](test-cases.md#a-029) | Có assertion thiết kế |
| A không sửa B bằng extra ID | [A-033](test-cases.md#a-033), [A-034](test-cases.md#a-034), [A-035](test-cases.md#a-035) | Có assertion thiết kế |
| Client không tự đổi role | [A-030](test-cases.md#a-030), [A-031](test-cases.md#a-031), [A-032](test-cases.md#a-032) | Có assertion thiết kế |
| SQL literal không gây thay đổi B | [A-036](test-cases.md#a-036), [A-037](test-cases.md#a-037) | Có assertion thiết kế |
| Profile baseline → giá trị hợp lệ mới | [A-001](test-cases.md#a-001), [A-039](test-cases.md#a-039) | Có assertion thiết kế |
| Sau update hợp lệ, thử phone sai không làm lưu phone sai | [A-040](test-cases.md#a-040) | Có assertion thiết kế |
| Hai update hợp lệ liên tiếp, assert từng bước | [A-039](test-cases.md#a-039) | Có assertion thiết kế |
| Response success khớp contract chưa được cung cấp | Chưa có oracle/fixture đủ | Chưa đủ căn cứ |
| Response rejection khớp contract chưa được cung cấp | Chưa có oracle/fixture đủ | Chưa đủ căn cứ |
| Chứng minh query thực sự dùng parameters theo SEC-05, không chỉ không thấy exploit | Chưa có oracle/fixture đủ | Chưa đủ căn cứ |
| Cập nhật profile bằng token B. Profile B được cập nhật, profile A không đổi. | [A-043](test-cases.md#a-043) | Có assertion thiết kế |
| Đồng thời thiếu JWT và phone sai định dạng. Profile A/B không thay đổi. | [A-044](test-cases.md#a-044) | Có assertion thiết kế |
| Cập nhật không hợp lệ, sau đó cập nhật hợp lệ. Request sau cập nhật thành công. | [A-045](test-cases.md#a-045) | Có assertion thiết kế |
| Gửi cùng request PUT hợp lệ hai lần. Giá trị profile sau hai lần cập nhật giống nhau. | [A-046](test-cases.md#a-046) | Có assertion thiết kế |
| Phone chứa khoảng trắng cuối chuỗi. Không lưu phone chứa khoảng trắng. | [A-047](test-cases.md#a-047) | Có assertion thiết kế |
| Name chứa dấu nháy đơn, ví dụ O’Connor. Lưu và đọc lại đúng giá trị nếu đặc tả cho phép. | [A-048](test-cases.md#a-048) | Chưa đủ căn cứ |

## Giới hạn đã được HUMAN nhận xét

- Domain: name/address chưa có đầy đủ partitions có oracle. A-014 đã giữ prefix ASCII 0 nhưng policy Unicode chưa chốt. A-048 thêm apostrophe ordinary-data probe, chưa tự xác nhận validity.
- Decision Table: AI ban đầu chọn 4/8 tổ hợp D1/D2/D3/D5. HUMAN A-044 bổ sung D6 (JWT thiếu, phone sai): hiện chọn 5/8; D4/D7/D8 vẫn deferred, không gọi full table coverage.
- State: A-045 bổ sung invalid→valid; A-046 bổ sung same-data repeated PUT, chỉ kiểm tra dữ liệu profile, không tự khẳng định HTTP response hay mọi side effect giống nhau.
- Security: A-029 đã có token expired đúng chữ ký được kiểm tra offline; chưa biết server reject thực tế. A-036/A-037 không chứng minh mọi query được parameterized; SEC-05 vẫn UNCOVERED implementation proof.
- Response Schema: chưa có oracle đủ, vẫn UNASSESSABLE.

Selected feasible obligations: 28/28 có thiết kế. Ngoài mẫu số đó còn 4 UNKNOWN obligations (success/error schema, parameterization proof, apostrophe policy). Không gọi overall 100%/COMPLETE. 31 READY là AI readiness; human verdict INCOMPLETE không tự đổi khi sửa fixture. Executed=0; verified=0.

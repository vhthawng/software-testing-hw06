# Human audit API-C đã ghi nhận

**27 VALID, 0 INVALID, 17 INCOMPLETE** trên 44 case AI gốc (tách `C-024` thành `C-024` + `C-024B` = 45 case AI). Đã tích hợp **6 case HUMAN** (`C-045`–`C-050`). Giữ nguyên nguyên văn verdict/lý do của SV, giữ `origin = AI` cho case AI và không tự nâng `INCOMPLETE` sang `VALID`.

| Case | Verdict SV | Lý do | Đề xuất sửa | Xử lý hiện tại |
|---|---|---|---|---|
| [C-001](test-cases.md#c-001) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-002](test-cases.md#c-002) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-003](test-cases.md#c-003) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-004](test-cases.md#c-004) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-005](test-cases.md#c-005) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-006](test-cases.md#c-006) | INCOMPLETE | Chưa có quy định xử lý name chỉ chứa whitespace. | Làm rõ trimming policy và bổ sung assertion. | Giữ gap mở và probe quan sát; không tự bịa quy tắc |
| [C-007](test-cases.md#c-007) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-008](test-cases.md#c-008) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-009](test-cases.md#c-009) | INCOMPLETE | Chưa xác định chính sách ép kiểu name từ number sang string. | Bổ sung type validation oracle. | Giữ gap mở và probe quan sát; không tự bịa quy tắc |
| [C-010](test-cases.md#c-010) | INCOMPLETE | FR-15 quy định 255 ký tự, không phải 255 bytes. AI chưa tận dụng được oracle này. | Bổ sung expected result chấp nhận và lưu đúng 255 ký tự Unicode theo cách hiểu thông thường của FR-15. | Đã áp dụng sửa steps/assertions theo đề xuất SV; giữ nguyên nhãn INCOMPLETE lịch sử |
| [C-011](test-cases.md#c-011) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-012](test-cases.md#c-012) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-013](test-cases.md#c-013) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-014](test-cases.md#c-014) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-015](test-cases.md#c-015) | INCOMPLETE | 0.01 thỏa mãn điều kiện price > 0 nhưng AI chỉ quan sát. Chưa có quy định precision. | Bổ sung oracle về giá dương; làm rõ precision và không gọi 0.01 là giá nhỏ nhất khi chưa có căn cứ. | Đã áp dụng sửa steps/assertions theo đề xuất SV; giữ nguyên nhãn INCOMPLETE lịch sử |
| [C-016](test-cases.md#c-016) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-017](test-cases.md#c-017) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-018](test-cases.md#c-018) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-019](test-cases.md#c-019) | INCOMPLETE | Chưa rõ chính sách coercion đối với numeric string. | Nếu chấp nhận, kiểm tra giá trị số được lưu chính xác. | Đã áp dụng sửa steps/assertions theo đề xuất SV; giữ nguyên nhãn INCOMPLETE lịch sử |
| [C-020](test-cases.md#c-020) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-021](test-cases.md#c-021) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-022](test-cases.md#c-022) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-023](test-cases.md#c-023) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-024](test-cases.md#c-024) | INCOMPLETE | Thay đổi đồng thời description và imageUrl khiến khó xác định nguyên nhân lỗi. | Tách thành hai case và làm rõ empty-string policy. | Đã áp dụng sửa steps/assertions theo đề xuất SV; giữ nguyên nhãn INCOMPLETE lịch sử |
| [C-024B](test-cases.md#c-024b) | INCOMPLETE | Thay đổi đồng thời description và imageUrl khiến khó xác định nguyên nhân lỗi. | Tách thành hai case và làm rõ empty-string policy. | Case AI tách từ C-024 theo đề xuất SV (cô lập imageUrl=""); giữ nhãn INCOMPLETE |
| [C-025](test-cases.md#c-025) | INCOMPLETE | Chưa xác định hành vi khi thiếu các field không bắt buộc. | Kiểm tra ba trường bắt buộc được cập nhật đúng; làm rõ giá trị của các field bị thiếu. | Đã áp dụng sửa steps/assertions theo đề xuất SV; giữ nguyên nhãn INCOMPLETE lịch sử |
| [C-026](test-cases.md#c-026) | INCOMPLETE | Spec không quy định URL validation. | Xác nhận format rule trước khi đặt expected result. | Giữ gap mở và probe quan sát; không tự bịa quy tắc |
| [C-027](test-cases.md#c-027) | INCOMPLETE | Chỉ kiểm tra hai sản phẩm hiện có không đổi, chưa kiểm tra phát sinh sản phẩm ngoài ý muốn. | Xác nhận ID không tồn tại trước test và kiểm tra không tạo mới sản phẩm sau PUT. | Đã áp dụng sửa steps/assertions theo đề xuất SV; giữ nguyên nhãn INCOMPLETE lịch sử |
| [C-028](test-cases.md#c-028) | INCOMPLETE | Chỉ kiểm tra hai sản phẩm hiện có không đổi, chưa kiểm tra phát sinh sản phẩm ngoài ý muốn. | Xác nhận ID không tồn tại trước test và kiểm tra không tạo mới sản phẩm sau PUT. | Đã áp dụng sửa steps/assertions theo đề xuất SV; giữ nguyên nhãn INCOMPLETE lịch sử |
| [C-029](test-cases.md#c-029) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-030](test-cases.md#c-030) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-031](test-cases.md#c-031) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-032](test-cases.md#c-032) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-033](test-cases.md#c-033) | VALID | C-033 hợp lệ về thiết kế với điều kiện có fixture expired JWT. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-034](test-cases.md#c-034) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-035](test-cases.md#c-035) | INCOMPLETE | Chỉ assert control product không đổi, chưa kiểm tra target và tính toàn vẹn ID. | Kiểm tra target không bị đổi ID; nếu request được chấp nhận, chỉ target được cập nhật. | Đã áp dụng sửa steps/assertions theo đề xuất SV; giữ nguyên nhãn INCOMPLETE lịch sử |
| [C-036](test-cases.md#c-036) | VALID | C-036 chỉ hợp lệ trong phạm vi kiểm tra SQL injection về mặt hành vi, không chứng minh toàn bộ SEC-05. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-037](test-cases.md#c-037) | INCOMPLETE | API response không đủ chứng minh XSS trên UI. | Giữ dạng security probe, kiểm tra SEC-04 qua UI riêng. | Giữ gap mở và probe quan sát; không tự bịa quy tắc |
| [C-038](test-cases.md#c-038) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-039](test-cases.md#c-039) | VALID | Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15. | Không cần sửa đáng kể | Giữ thiết kế đã được chấp nhận |
| [C-040](test-cases.md#c-040) | INCOMPLETE | Chỉ đọc dữ liệu sau lần PUT thứ hai, chưa chứng minh idempotency giữa hai lần cập nhật. | GET và assert sau từng lần PUT. | Đã áp dụng sửa steps/assertions theo đề xuất SV; giữ nguyên nhãn INCOMPLETE lịch sử |
| [C-041](test-cases.md#c-041) | INCOMPLETE | Chưa xác minh DELETE thành công trước khi PUT. | Kiểm tra sản phẩm đã biến mất trước khi thực hiện PUT. | Đã áp dụng sửa steps/assertions theo đề xuất SV; giữ nguyên nhãn INCOMPLETE lịch sử |
| [C-042](test-cases.md#c-042) | INCOMPLETE | Thiếu success/error response schema trong API Specification. | Bổ sung response contract. Giữ authentication assertion hiện có của C-043. | Giữ gap mở và probe quan sát; không tự bịa quy tắc |
| [C-043](test-cases.md#c-043) | INCOMPLETE | Thiếu success/error response schema trong API Specification. | Bổ sung response contract. Giữ authentication assertion hiện có của C-043. | Giữ gap mở và probe quan sát; không tự bịa quy tắc |
| [C-044](test-cases.md#c-044) | INCOMPLETE | Chỉ quan sát kiểu dữ liệu price giữa hai sản phẩm. | Bổ sung assertion về tính nhất quán kiểu dữ liệu và giá trị số; chưa áp đặt kiểu cụ thể khi thiếu schema. | Đã áp dụng sửa steps/assertions theo đề xuất SV; giữ nguyên nhãn INCOMPLETE lịch sử |

## 6 Case HUMAN tự bổ sung (§6.3)

| ID | Kịch bản | Expected | Vì sao AI bỏ sót | Readiness |
|---|---|---|---|---|
| [C-045](test-cases.md#c-045) | Cập nhật với category_id = -1 không thuộc danh mục hiện có. | Từ chối cập nhật; target và control không đổi. | Gộp giá trị 0 và số âm vào cùng coverage obligation nhưng chỉ sinh case cho 0. | READY |
| [C-046](test-cases.md#c-046) | Cập nhật với category_id = "abc". | Không chấp nhận danh mục không tồn tại; dữ liệu sản phẩm không đổi. | Chỉ kiểm tra sự tồn tại của ID dạng số, bỏ qua sai định dạng. | READY |
| [C-047](test-cases.md#c-047) | Gửi body JSON rỗng {} bằng Admin JWT hợp lệ. | Từ chối cập nhật do thiếu các trường bắt buộc; sản phẩm không đổi. | Chỉ kiểm tra từng trường bắt buộc bị thiếu riêng lẻ. | READY |
| [C-048](test-cases.md#c-048) | Tạo một danh mục chưa có sản phẩm, xóa danh mục đó rồi dùng ID đã xóa để cập nhật sản phẩm. | Không cập nhật sản phẩm sang danh mục đã bị xóa. | Chỉ xét ID không tồn tại tĩnh, chưa xét sự thay đổi trạng thái của danh mục. | READY |
| [C-049](test-cases.md#c-049) | User thường có JWT hợp lệ gửi request cập nhật sản phẩm kèm role="admin" trong body. | Request bị từ chối; sản phẩm không đổi. | Tập trung vào JWT tampering, bỏ qua kết hợp authorization và body manipulation. | READY |
| [C-050](test-cases.md#c-050) | Gửi đầy đủ body nhưng chỉ thay đổi giá, giữ nguyên bốn trường còn lại theo baseline. | Chỉ giá của target thay đổi; các field còn lại và control product giữ nguyên. | Các positive cases chủ yếu thay đổi đồng thời nhiều field, chưa kiểm tra cập nhật độc lập. | READY |

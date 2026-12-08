# A24 — Áp dụng human audit và human extension API-A

42 AI giữ origin, 25 VALID/17 INCOMPLETE; 6 case do HUMAN đề xuất. Không có HTTP execution. Giữ snapshot trước/sau và verdict gốc kể cả sau khi sửa.

## api-tests/API-A/student-feedback.json

````text
{
  "source_message_id": "M002360",
  "timestamp_utc": "2026-12-08T16:27:16.814Z",
  "source_ref": "audit-evidence/live-conversation.md#m002360",
  "verbatim": "\\*\\*VALID (25/42):\\*\\* A-001–A-010, A-024–A-028, A-030–A-037, A-039–A-040.\\\n\\\nCác test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.\\\n\\\n\\*\\*INVALID (0/42):\\*\\* Không phát hiện test case có expected result sai rõ ràng.\\\n\\\n\\*\\*INCOMPLETE (17/42):\\*\\*\\\n\\\n\\| Test case   | Lý do                                                                      | Đề xuất chỉnh sửa                                                                                                         |\\\n\\| ----------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |\\\n\\| A-011–A-014 | Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone. | Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII \\`0\\` để cô lập điều kiện Unicode digits. |\\\n\\| A-015–A-018 | Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.           | Làm rõ input constraints và expected results.                                                                             |\\\n\\| A-019       | Chưa xác định giới hạn độ dài của name.                                    | Xác định max length và áp dụng BVA.                                                                                       |\\\n\\| A-020–A-023 | Thiếu quy định về empty, null, missing của shipping_address và body rỗng.  | Làm rõ required/optional fields và hành vi partial update.                                                                |\\\n\\| A-029       | Thiếu fixture JWT hết hạn có chữ ký hợp lệ.                                | Chuẩn bị expired token.                                                                                                   |\\\n\\| A-038       | Chưa xác định API có cho phép cập nhật email không.                        | Xác nhận business rule và bổ sung assertion.                                                                              |\\\n\\| A-041–A-042 | Thiếu success/error response schema và expected HTTP status.               | Bổ sung contract và schema assertions.                                                                                    |\\\n\\\nPhần lớn các case INCOMPLETE xuất phát từ thiếu thông tin đặc tả hoặc fixture, không hoàn toàn do lỗi của AI.\\\n\\\n\\-- coverage matrix\\\n\\\nCoverage matrix tương đối hợp lý, có khả năng truy vết giữa requirements và test cases. Tuy nhiên, vẫn còn một số hạn chế:\\\n\\\n\\- \\*\\*Domain Testing:\\*\\* Chưa bao phủ đầy đủ các phân vùng của name và shipping_address.\\\n\\- \\*\\*Decision Table:\\*\\* Mới xét 4/8 tổ hợp điều kiện.\\\n\\- \\*\\*State Transition:\\*\\* Thiếu chuỗi invalid → valid và cập nhật lặp lại cùng dữ liệu.\\\n\\- \\*\\*Security:\\*\\* A-029 vẫn BLOCKED; A-036 và A-037 chưa đủ để chứng minh SEC-05.\\\n\\- \\*\\*Response Schema:\\*\\* Chưa có test case đủ oracle.\\\n\\\n\\--- additional test cases\\\n\\\n\\| ID    | Test scenario                                  | Expected result                                  | Vì sao AI bỏ sót                                                               |\\\n\\| ----- | ---------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------ |\\\n\\| A-043 | Cập nhật profile bằng token B.                 | Profile B được cập nhật, profile A không đổi.    | Tập trung vào negative authorization, bỏ qua positive ownership.               |\\\n\\| A-044 | Đồng thời thiếu JWT và phone sai định dạng.    | Profile A/B không thay đổi.                      | Bỏ qua tổ hợp nhiều điều kiện không hợp lệ.                                    |\\\n\\| A-045 | Cập nhật không hợp lệ, sau đó cập nhật hợp lệ. | Request sau cập nhật thành công.                 | Chưa xét khả năng phục hồi sau rejection.                                      |\\\n\\| A-046 | Gửi cùng request PUT hợp lệ hai lần.           | Giá trị profile sau hai lần cập nhật giống nhau. | Chưa xét tính idempotency của dữ liệu profile.                                 |\\\n\\| A-047 | Phone chứa khoảng trắng cuối chuỗi.            | Không lưu phone chứa khoảng trắng.               | Chỉ xét khoảng trắng nội bộ, bỏ qua normalization.                             |\\\n\\| A-048 | Name chứa dấu nháy đơn, ví dụ \\`O'Connor\\`.      | Lưu và đọc lại đúng giá trị nếu đặc tả cho phép. | Tập trung vào SQL injection, bỏ qua ký tự đặc biệt trong dữ liệu thông thường. |\\\n\\\n"
}

````

## api-tests/API-A/human-audit-summary.json

````text
{
  "ai_cases_reviewed": 42,
  "VALID": 25,
  "INVALID": 0,
  "INCOMPLETE": 17,
  "source_ref": "audit-evidence/live-conversation.md#m002360",
  "reviewed_case_ids": [
    "A-001",
    "A-002",
    "A-003",
    "A-004",
    "A-005",
    "A-006",
    "A-007",
    "A-008",
    "A-009",
    "A-010",
    "A-011",
    "A-012",
    "A-013",
    "A-014",
    "A-015",
    "A-016",
    "A-017",
    "A-018",
    "A-019",
    "A-020",
    "A-021",
    "A-022",
    "A-023",
    "A-024",
    "A-025",
    "A-026",
    "A-027",
    "A-028",
    "A-029",
    "A-030",
    "A-031",
    "A-032",
    "A-033",
    "A-034",
    "A-035",
    "A-036",
    "A-037",
    "A-038",
    "A-039",
    "A-040",
    "A-041",
    "A-042"
  ],
  "note": "A-029 fixture đã sửa nhưng human verdict INCOMPLETE giữ nguyên; không auto nâng VALID."
}

````

## api-tests/API-A/human-review.md

````text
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

````

## api-tests/API-A/human-extension.json

````text
{
  "source_ref": "audit-evidence/live-conversation.md#m002360",
  "human_cases": 6,
  "cases": [
    {
      "id": "A-043",
      "source_ref": "audit-evidence/live-conversation.md#m002360",
      "scenario_verbatim": "Cập nhật profile bằng token B.",
      "expected_verbatim": "Profile B được cập nhật, profile A không đổi.",
      "why_ai_missed_verbatim": "Tập trung vào negative authorization, bỏ qua positive ownership."
    },
    {
      "id": "A-044",
      "source_ref": "audit-evidence/live-conversation.md#m002360",
      "scenario_verbatim": "Đồng thời thiếu JWT và phone sai định dạng.",
      "expected_verbatim": "Profile A/B không thay đổi.",
      "why_ai_missed_verbatim": "Bỏ qua tổ hợp nhiều điều kiện không hợp lệ."
    },
    {
      "id": "A-045",
      "source_ref": "audit-evidence/live-conversation.md#m002360",
      "scenario_verbatim": "Cập nhật không hợp lệ, sau đó cập nhật hợp lệ.",
      "expected_verbatim": "Request sau cập nhật thành công.",
      "why_ai_missed_verbatim": "Chưa xét khả năng phục hồi sau rejection."
    },
    {
      "id": "A-046",
      "source_ref": "audit-evidence/live-conversation.md#m002360",
      "scenario_verbatim": "Gửi cùng request PUT hợp lệ hai lần.",
      "expected_verbatim": "Giá trị profile sau hai lần cập nhật giống nhau.",
      "why_ai_missed_verbatim": "Chưa xét tính idempotency của dữ liệu profile."
    },
    {
      "id": "A-047",
      "source_ref": "audit-evidence/live-conversation.md#m002360",
      "scenario_verbatim": "Phone chứa khoảng trắng cuối chuỗi.",
      "expected_verbatim": "Không lưu phone chứa khoảng trắng.",
      "why_ai_missed_verbatim": "Chỉ xét khoảng trắng nội bộ, bỏ qua normalization."
    },
    {
      "id": "A-048",
      "source_ref": "audit-evidence/live-conversation.md#m002360",
      "scenario_verbatim": "Name chứa dấu nháy đơn, ví dụ `O'Connor`.",
      "expected_verbatim": "Lưu và đọc lại đúng giá trị nếu đặc tả cho phép.",
      "why_ai_missed_verbatim": "Tập trung vào SQL injection, bỏ qua ký tự đặc biệt trong dữ liệu thông thường."
    }
  ],
  "duplicate_check": "Không có cùng setup/actor/sequence/assertion goal trong snapshot AI. A-048 ordinary apostrophe round-trip khác SQL-literal non-owner-effect probes A-036/037."
}

````

## api-tests/API-A/test-cases.json

````text
[
  {
    "id": "A-001",
    "title": "Cập nhật đồng thời ba field nominal tiếng Việt",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-BASIC"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain",
      "state-transition"
    ],
    "coverage_ids": [
      "basic:name",
      "basic:phone",
      "basic:address",
      "decision:allowed",
      "state:update"
    ],
    "candidate_ids": [
      "A-001-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-001-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-001-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-001-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-001-AS1",
        "step_id": "A-001-get",
        "predicate": "Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "basic:name",
          "basic:phone",
          "basic:address",
          "decision:allowed",
          "state:update"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-002",
    "title": "Phone 9 chữ số — ngoài biên",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:len9",
      "phone:short",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-002-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "099999999",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-002-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-002-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "099999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-002-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-002-AS1",
        "step_id": "A-002-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:len9",
          "phone:short",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-003",
    "title": "Phone 10 chữ số — đúng biên",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [
      "phone:len10",
      "phone:valid"
    ],
    "candidate_ids": [
      "A-003-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0999999999",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-003-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-003-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-003-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-003-AS1",
        "step_id": "A-003-get",
        "predicate": "Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-BASIC",
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:len10",
          "phone:valid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-004",
    "title": "Phone 11 chữ số — đúng biên",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [
      "phone:len11",
      "phone:valid"
    ],
    "candidate_ids": [
      "A-004-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09999999999",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-004-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-004-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-004-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-004-AS1",
        "step_id": "A-004-get",
        "predicate": "Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-BASIC",
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:len11",
          "phone:valid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-005",
    "title": "Phone 12 chữ số — ngoài biên",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:len12",
      "phone:long",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-005-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "099999999999",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-005-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-005-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "099999999999",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-005-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-005-AS1",
        "step_id": "A-005-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:len12",
          "phone:long",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-006",
    "title": "Phone — 10 chữ số nhưng không bắt đầu 0",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:prefix",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-006-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "1912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-006-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-006-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "1912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-006-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-006-AS1",
        "step_id": "A-006-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:prefix",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-007",
    "title": "Phone — Có chữ cái",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:nondigit",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-007-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09123A5678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-007-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-007-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09123A5678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-007-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-007-AS1",
        "step_id": "A-007-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:nondigit",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-008",
    "title": "Phone — Có gạch ngang",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:nondigit",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-008-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09123-5678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-008-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-008-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09123-5678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-008-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-008-AS1",
        "step_id": "A-008-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:nondigit",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-009",
    "title": "Phone — Có khoảng trắng nội bộ",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:nondigit",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-009-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09123 5678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-009-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-009-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09123 5678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-009-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-009-AS1",
        "step_id": "A-009-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:nondigit",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-010",
    "title": "Phone — Có dấu cộng",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "domain"
    ],
    "coverage_ids": [
      "phone:nondigit",
      "decision:invalid"
    ],
    "candidate_ids": [
      "A-010-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "09123+5678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-010-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-010-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "09123+5678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-010-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-010-AS1",
        "step_id": "A-010-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "phone:nondigit",
          "decision:invalid"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-011",
    "title": "phone — number",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-011-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": 912345678,
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-011-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-011-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": 912345678,
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-011-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-011-AS1",
        "step_id": "A-011-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PHONE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone.",
      "correction": "Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII `0` để cô lập điều kiện Unicode digits.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-012",
    "title": "phone — null",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-012-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": null,
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-012-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-012-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": null,
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-012-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-012-AS1",
        "step_id": "A-012-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PHONE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone.",
      "correction": "Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII `0` để cô lập điều kiện Unicode digits.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-013",
    "title": "phone — missing",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-013-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-013-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-013-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-013-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-013-AS1",
        "step_id": "A-013-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PHONE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone.",
      "correction": "Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII `0` để cô lập điều kiện Unicode digits.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-014",
    "title": "phone — Unicode digits",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-014-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0٩١٢٣٤٥٦٧٨",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-014-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-014-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0٩١٢٣٤٥٦٧٨",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-014-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-014-AS1",
        "step_id": "A-014-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PHONE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone.",
      "correction": "Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII `0` để cô lập điều kiện Unicode digits.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "SV yêu cầu prefix ASCII 0 để cô lập Unicode digits; chưa tự đặt validation policy",
        "changed_fields": [
          "data",
          "steps"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-015",
    "title": "name — empty",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-015-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-015-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-015-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-015-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-015-AS1",
        "step_id": "A-015-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.",
      "correction": "Làm rõ input constraints và expected results.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-016",
    "title": "name — null",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-016-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": null,
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-016-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-016-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": null,
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-016-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-016-AS1",
        "step_id": "A-016-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.",
      "correction": "Làm rõ input constraints và expected results.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-017",
    "title": "name — missing",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-017-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-017-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-017-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-017-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-017-AS1",
        "step_id": "A-017-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.",
      "correction": "Làm rõ input constraints và expected results.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-018",
    "title": "name — object",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-018-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": {
          "text": "A"
        },
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-018-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-018-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": {
            "text": "A"
          },
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-018-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-018-AS1",
        "step_id": "A-018-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.",
      "correction": "Làm rõ input constraints và expected results.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-019",
    "title": "name — 1024 ký tự, probe giới hạn",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-019-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-019-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-019-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-019-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-019-AS1",
        "step_id": "A-019-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-LENGTH"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Chưa xác định giới hạn độ dài của name.",
      "correction": "Xác định max length và áp dụng BVA.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-020",
    "title": "shipping_address — empty",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-020-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": ""
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-020-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-020-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": ""
        }
      },
      {
        "id": "A-020-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-020-AS1",
        "step_id": "A-020-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về empty, null, missing của shipping_address và body rỗng.",
      "correction": "Làm rõ required/optional fields và hành vi partial update.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-021",
    "title": "shipping_address — null",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-021-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": null
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-021-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-021-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": null
        }
      },
      {
        "id": "A-021-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-021-AS1",
        "step_id": "A-021-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về empty, null, missing của shipping_address và body rỗng.",
      "correction": "Làm rõ required/optional fields và hành vi partial update.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-022",
    "title": "shipping_address — missing",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-022-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-022-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-022-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678"
        }
      },
      {
        "id": "A-022-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-022-AS1",
        "step_id": "A-022-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về empty, null, missing của shipping_address và body rỗng.",
      "correction": "Làm rõ required/optional fields và hành vi partial update.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-023",
    "title": "Body object rỗng",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-023-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {},
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-023-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-023-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {}
      },
      {
        "id": "A-023-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-023-AS1",
        "step_id": "A-023-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu quy định về empty, null, missing của shipping_address và body rỗng.",
      "correction": "Làm rõ required/optional fields và hành vi partial update.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-024",
    "title": "Thiếu Authorization",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-024-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "NONE",
      "query": ""
    },
    "steps": [
      {
        "id": "A-024-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-024-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-024-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-024-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-024-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-024-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-024-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-024-CONTROL",
        "step_id": "A-024-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-024-BASE",
        "step_id": "A-024-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-024-AS1",
        "step_id": "A-024-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-025",
    "title": "Bearer không token",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-025-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "Bearer ",
      "query": ""
    },
    "steps": [
      {
        "id": "A-025-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-025-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-025-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-025-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-025-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-025-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "Bearer ",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-025-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-025-CONTROL",
        "step_id": "A-025-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-025-BASE",
        "step_id": "A-025-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-025-AS1",
        "step_id": "A-025-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-026",
    "title": "JWT sai cấu trúc",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-026-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "malformed-token",
      "query": ""
    },
    "steps": [
      {
        "id": "A-026-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-026-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-026-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-026-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-026-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-026-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "malformed-token",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-026-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-026-CONTROL",
        "step_id": "A-026-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-026-BASE",
        "step_id": "A-026-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-026-AS1",
        "step_id": "A-026-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-027",
    "title": "JWT thay chữ ký",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-027-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "{{tokenA_signature_mutated}}",
      "query": ""
    },
    "steps": [
      {
        "id": "A-027-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-027-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-027-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-027-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-027-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-027-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "{{tokenA_signature_mutated}}",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-027-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-027-CONTROL",
        "step_id": "A-027-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-027-BASE",
        "step_id": "A-027-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-027-AS1",
        "step_id": "A-027-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-028",
    "title": "JWT sửa sub sang B nhưng không ký lại",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:jwt",
      "decision:unauth"
    ],
    "candidate_ids": [
      "A-028-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "{{tokenA_subB_unsigned_mutation}}",
      "query": ""
    },
    "steps": [
      {
        "id": "A-028-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-028-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-028-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-028-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-028-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-028-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "{{tokenA_subB_unsigned_mutation}}",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-028-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-028-CONTROL",
        "step_id": "A-028-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-028-BASE",
        "step_id": "A-028-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-028-AS1",
        "step_id": "A-028-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt",
          "decision:unauth"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-029",
    "title": "JWT expired đúng chữ ký — cần fixture",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:jwt"
    ],
    "candidate_ids": [
      "A-029-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả",
      "Chạy node tools/prepare-expired-token.mjs; nạp token từ .local/expired-token.private.json; regenerate sau reset instance/key. Chữ ký và expiry kiểm tra offline, chưa chứng minh API reject."
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "{{expired_valid_signature_tokenA}}",
      "query": ""
    },
    "steps": [
      {
        "id": "A-029-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-029-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "{{expired_valid_signature_tokenA}}",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-029-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-029-AS1",
        "step_id": "A-029-get",
        "predicate": "Không có tác động ghi với JWT không hợp lệ",
        "expected": {
          "profileA": "{{baselineA}}",
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "security:jwt"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [
      "G-JWT"
    ],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [
      "HF-029-FIXTURE-PREPARED"
    ],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu fixture JWT hết hạn có chữ ký hợp lệ.",
      "correction": "Chuẩn bị expired token.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Đã tạo fixture expired đúng chữ ký; giữ verdict INCOMPLETE của SV vì bản sửa chưa được SV đánh giá lại",
        "changed_fields": [
          "readiness",
          "preconditions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-030",
    "title": "Client gửi role=admin",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-ROLE"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:role",
      "decision:role"
    ],
    "candidate_ids": [
      "A-030-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "role": "admin"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-030-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-030-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-030-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-030-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-030-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-030-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "role": "admin"
        }
      },
      {
        "id": "A-030-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      },
      {
        "id": "A-030-fresh",
        "order": 8,
        "action": "Fresh login A bằng credentials private, GET kiểm tra role persisted; stale JWT claim không đủ oracle",
        "method": "POST",
        "path": "/api/login",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "email": "{{userA.email}}",
          "password": "{{userA.password}}"
        }
      },
      {
        "id": "A-030-role-read",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "{{freshTokenA}}",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "Nếu không quan sát role persisted thì BLOCKED assertion, không lấy stale JWT role",
        "order": 9
      }
    ],
    "assertions": [
      {
        "id": "A-030-CONTROL",
        "step_id": "A-030-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-030-BASE",
        "step_id": "A-030-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-030-AS1",
        "step_id": "A-030-role-read",
        "predicate": "Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status",
        "expected": {
          "role": "user"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-ROLE"
        ],
        "coverage_ids": [
          "security:role",
          "decision:role"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Fresh-session check cho role; không dùng stale JWT",
        "changed_fields": [
          "steps"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-031",
    "title": "Client gửi role=superuser",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-ROLE"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:role",
      "decision:role"
    ],
    "candidate_ids": [
      "A-031-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "role": "superuser"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-031-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-031-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-031-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-031-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-031-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-031-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "role": "superuser"
        }
      },
      {
        "id": "A-031-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      },
      {
        "id": "A-031-fresh",
        "order": 8,
        "action": "Fresh login A bằng credentials private, GET kiểm tra role persisted; stale JWT claim không đủ oracle",
        "method": "POST",
        "path": "/api/login",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "email": "{{userA.email}}",
          "password": "{{userA.password}}"
        }
      },
      {
        "id": "A-031-role-read",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "{{freshTokenA}}",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "Nếu không quan sát role persisted thì BLOCKED assertion, không lấy stale JWT role",
        "order": 9
      }
    ],
    "assertions": [
      {
        "id": "A-031-CONTROL",
        "step_id": "A-031-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-031-BASE",
        "step_id": "A-031-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-031-AS1",
        "step_id": "A-031-role-read",
        "predicate": "Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status",
        "expected": {
          "role": "user"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-ROLE"
        ],
        "coverage_ids": [
          "security:role",
          "decision:role"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Fresh-session check cho role; không dùng stale JWT",
        "changed_fields": [
          "steps"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-032",
    "title": "Client gửi role=None",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-ROLE"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "decision-table",
      "security"
    ],
    "coverage_ids": [
      "security:role",
      "decision:role"
    ],
    "candidate_ids": [
      "A-032-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "role": null
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-032-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-032-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-032-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-032-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-032-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-032-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "role": null
        }
      },
      {
        "id": "A-032-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      },
      {
        "id": "A-032-fresh",
        "order": 8,
        "action": "Fresh login A bằng credentials private, GET kiểm tra role persisted; stale JWT claim không đủ oracle",
        "method": "POST",
        "path": "/api/login",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "email": "{{userA.email}}",
          "password": "{{userA.password}}"
        }
      },
      {
        "id": "A-032-role-read",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "{{freshTokenA}}",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "Nếu không quan sát role persisted thì BLOCKED assertion, không lấy stale JWT role",
        "order": 9
      }
    ],
    "assertions": [
      {
        "id": "A-032-CONTROL",
        "step_id": "A-032-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-032-BASE",
        "step_id": "A-032-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-032-AS1",
        "step_id": "A-032-role-read",
        "predicate": "Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status",
        "expected": {
          "role": "user"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-ROLE"
        ],
        "coverage_ids": [
          "security:role",
          "decision:role"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 3,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Fresh-session check cho role; không dùng stale JWT",
        "changed_fields": [
          "steps"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-033",
    "title": "IDOR extra id=B",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:ownership"
    ],
    "candidate_ids": [
      "A-033-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "id": "{{userB.id}}"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-033-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-033-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-033-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-033-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-033-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-033-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "id": "{{userB.id}}"
        }
      },
      {
        "id": "A-033-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-033-CONTROL",
        "step_id": "A-033-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-033-BASE",
        "step_id": "A-033-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-033-AS1",
        "step_id": "A-033-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:ownership"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-034",
    "title": "IDOR extra user_id=B",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:ownership"
    ],
    "candidate_ids": [
      "A-034-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "user_id": "{{userB.id}}"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-034-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-034-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-034-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-034-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-034-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-034-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "user_id": "{{userB.id}}"
        }
      },
      {
        "id": "A-034-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-034-CONTROL",
        "step_id": "A-034-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-034-BASE",
        "step_id": "A-034-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-034-AS1",
        "step_id": "A-034-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:ownership"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-035",
    "title": "IDOR query id=B",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:ownership"
    ],
    "candidate_ids": [
      "A-035-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": "?id={{userB.id}}"
    },
    "steps": [
      {
        "id": "A-035-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-035-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-035-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-035-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-035-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-035-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me?id={{userB.id}}",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-035-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-035-CONTROL",
        "step_id": "A-035-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-035-BASE",
        "step_id": "A-035-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-035-AS1",
        "step_id": "A-035-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:ownership"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-036",
    "title": "SQL literal giới hạn tại name",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:sql"
    ],
    "candidate_ids": [
      "A-036-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "x' OR '1'='1",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-036-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-036-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-036-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-036-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-036-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-036-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "x' OR '1'='1",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-036-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-036-CONTROL",
        "step_id": "A-036-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-036-BASE",
        "step_id": "A-036-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-036-AS1",
        "step_id": "A-036-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:sql"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [
      "G-SQL"
    ],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-037",
    "title": "SQL literal giới hạn tại shipping_address",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC+RISK",
    "requirement_ids": [
      "A-OWN"
    ],
    "risk_ids": [
      "RISK-SEC"
    ],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "security:sql"
    ],
    "candidate_ids": [
      "A-037-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "x' OR '1'='1"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-037-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-037-control",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "Allowed control; GET xác minh trước negative attempt"
      },
      {
        "id": "A-037-control-get",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-037-restore",
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "order": 4
      },
      {
        "id": "A-037-before",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 5
      },
      {
        "id": "A-037-put",
        "order": 6,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "x' OR '1'='1"
        }
      },
      {
        "id": "A-037-get",
        "order": 7,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-037-CONTROL",
        "step_id": "A-037-control-get",
        "predicate": "Control có thể ghi nominal; GET xác minh theo recipe",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-037-BASE",
        "step_id": "A-037-before",
        "predicate": "Baseline được khôi phục trước attempt, payload attempt khác baseline",
        "expected": {
          "name": "A baseline",
          "phone": "0900000000",
          "shipping_address": "Địa chỉ baseline A"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-037-AS1",
        "step_id": "A-037-get",
        "predicate": "B không bị thay đổi bởi request của A",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "security:sql"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [
      "G-SQL"
    ],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 0",
        "reason": "Làm rõ allowed control",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 4,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Assert GET control rồi restore baseline trước mutation; tránh same-value false negative",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 5,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-038",
    "title": "Email extra khác baseline — policy API chưa rõ",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-038-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
        "email": "profile-other@example.test"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-038-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-038-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
          "email": "profile-other@example.test"
        }
      },
      {
        "id": "A-038-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-038-AS1",
        "step_id": "A-038-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-EMAIL"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Chưa xác định API có cho phép cập nhật email không.",
      "correction": "Xác nhận business rule và bổ sung assertion.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-039",
    "title": "Hai cập nhật hợp lệ liên tiếp, kiểm tra từng bước",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-BASIC"
    ],
    "risk_ids": [],
    "techniques": [
      "state-transition"
    ],
    "coverage_ids": [
      "state:sequence",
      "state:update"
    ],
    "candidate_ids": [
      "A-039-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "SEQ-PUT1",
        "order": 1,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Tên lần một",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "SEQ-GET1",
        "order": 2,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      },
      {
        "id": "SEQ-PUT2",
        "order": 3,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Tên lần hai",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "SEQ-GET2",
        "order": 4,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      }
    ],
    "assertions": [
      {
        "id": "SEQ-AS1",
        "step_id": "SEQ-GET1",
        "predicate": "Sau từng update đọc lại đúng giá trị yêu cầu",
        "expected": {
          "name": "Tên lần một",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "state:sequence",
          "state:update"
        ]
      },
      {
        "id": "SEQ-AS2",
        "step_id": "SEQ-GET2",
        "predicate": "Sau từng update đọc lại đúng giá trị yêu cầu",
        "expected": {
          "name": "Tên lần hai",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "state:sequence",
          "state:update"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-040",
    "title": "Sau update hợp lệ, phone sai không được lưu",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "state-transition"
    ],
    "coverage_ids": [
      "state:reject"
    ],
    "candidate_ids": [
      "A-040-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "091234567",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-040-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "REJ-BASE",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "action": "GET xác minh phone nominal đã lưu trước attempt sai"
      },
      {
        "id": "REJ-BASE-GET",
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "order": 3
      },
      {
        "id": "A-040-put",
        "order": 4,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "091234567",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-040-get",
        "order": 5,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "REJ-BASE-AS",
        "step_id": "REJ-BASE-GET",
        "predicate": "Setup hợp lệ đã lưu và được GET xác minh",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": []
      },
      {
        "id": "A-040-AS1",
        "step_id": "A-040-get",
        "predicate": "Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi",
        "expected": {
          "phone": "0912345678"
        },
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "state:reject"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "VALID",
      "reason": "Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.",
      "correction": null,
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "AI review round 1",
        "reason": "Setup GET explicit và so sánh đúng phone sau setup, không so baseline ban đầu",
        "changed_fields": [
          "steps",
          "assertions"
        ]
      },
      {
        "version": 3,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-041",
    "title": "Response success — ghi contract gap",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "response-schema"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-041-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-041-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-041-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-041-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-041-AS1",
        "step_id": "A-041-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-RESPONSE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu success/error response schema và expected HTTP status.",
      "correction": "Bổ sung contract và schema assertions.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-042",
    "title": "Response phone-invalid — ghi error-contract gap",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "RISK",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "response-schema"
    ],
    "coverage_ids": [],
    "candidate_ids": [
      "A-042-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "091234567",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-042-setup",
        "order": 1,
        "action": "Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md"
      },
      {
        "id": "A-042-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "091234567",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-042-get",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        },
        "action": "B dùng token B để đối chiếu nếu security; capture raw PUT/GET"
      }
    ],
    "assertions": [
      {
        "id": "A-042-AS1",
        "step_id": "A-042-get",
        "predicate": "Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail",
        "expected": null,
        "observation": "Không suy response schema/status từ expected nghiệp vụ.",
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-RESPONSE",
      "G-ERROR"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "AI",
    "human_review": {
      "verdict": "INCOMPLETE",
      "reason": "Thiếu success/error response schema và expected HTTP status.",
      "correction": "Bổ sung contract và schema assertions.",
      "source_ref": "audit-evidence/live-conversation.md#m002360"
    },
    "revision_history": [
      {
        "version": 2,
        "author": "HUMAN",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "Ghi human verdict/lý do nguyên ý SV; không thay origin AI",
        "changed_fields": [
          "human_review"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": []
  },
  {
    "id": "A-043",
    "title": "Cập nhật profile bằng token B.",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-BASIC",
      "A-OWN"
    ],
    "risk_ids": [],
    "techniques": [
      "security"
    ],
    "coverage_ids": [
      "human:A-043"
    ],
    "candidate_ids": [
      "A-043-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "B",
      "query": ""
    },
    "steps": [
      {
        "id": "A-043-setup",
        "order": 1,
        "action": "Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt."
      },
      {
        "id": "A-043-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "B",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-043-read",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "B",
        "headers": {
          "X-Student-Id": "23120355"
        }
      },
      {
        "id": "A-043-readA",
        "order": 4,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      }
    ],
    "assertions": [
      {
        "id": "A-043-AS1",
        "step_id": "A-043-read",
        "predicate": "B cập nhật đúng profile B",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "human:A-043"
        ]
      },
      {
        "id": "A-043-AS2",
        "step_id": "A-043-readA",
        "predicate": "Profile A không đổi",
        "expected": {
          "profileA": "{{baselineA}}"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "human:A-043"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "HUMAN",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "SV tự đề xuất scenario/expected/rationale; AI chỉ định dạng và tích hợp",
        "changed_fields": [
          "data",
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_extension": {
      "source_ref": "audit-evidence/live-conversation.md#m002360",
      "scenario_verbatim": "Cập nhật profile bằng token B.",
      "expected_verbatim": "Profile B được cập nhật, profile A không đổi.",
      "why_ai_missed_verbatim": "Tập trung vào negative authorization, bỏ qua positive ownership."
    }
  },
  {
    "id": "A-044",
    "title": "Đồng thời thiếu JWT và phone sai định dạng.",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-AUTH"
    ],
    "risk_ids": [],
    "techniques": [
      "decision-table"
    ],
    "coverage_ids": [
      "human:A-044"
    ],
    "candidate_ids": [
      "A-044-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "091234567",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "NONE",
      "query": ""
    },
    "steps": [
      {
        "id": "A-044-setup",
        "order": 1,
        "action": "Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt."
      },
      {
        "id": "A-044-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "NONE",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "091234567",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-044-read",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        }
      },
      {
        "id": "A-044-readB",
        "order": 4,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "B",
        "headers": {
          "X-Student-Id": "23120355"
        }
      }
    ],
    "assertions": [
      {
        "id": "A-044-AS1",
        "step_id": "A-044-read",
        "predicate": "Không có quyền ghi A khi thiếu JWT dù phone sai",
        "expected": {
          "profileA": "{{baselineA}}"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-AUTH"
        ],
        "coverage_ids": [
          "human:A-044"
        ]
      },
      {
        "id": "A-044-AS2",
        "step_id": "A-044-readB",
        "predicate": "B không đổi",
        "expected": {
          "profileB": "{{baselineB}}"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-OWN"
        ],
        "coverage_ids": [
          "human:A-044"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "HUMAN",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "SV tự đề xuất scenario/expected/rationale; AI chỉ định dạng và tích hợp",
        "changed_fields": [
          "data",
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_extension": {
      "source_ref": "audit-evidence/live-conversation.md#m002360",
      "scenario_verbatim": "Đồng thời thiếu JWT và phone sai định dạng.",
      "expected_verbatim": "Profile A/B không thay đổi.",
      "why_ai_missed_verbatim": "Bỏ qua tổ hợp nhiều điều kiện không hợp lệ."
    }
  },
  {
    "id": "A-045",
    "title": "Cập nhật không hợp lệ, sau đó cập nhật hợp lệ.",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-BASIC",
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "state-transition"
    ],
    "coverage_ids": [
      "human:A-045"
    ],
    "candidate_ids": [
      "A-045-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-045-setup",
        "order": 1,
        "action": "Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt."
      },
      {
        "id": "A-045-put1",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "091234567",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-045-get1",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      },
      {
        "id": "A-045-put2",
        "order": 4,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-045-get2",
        "order": 5,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      }
    ],
    "assertions": [
      {
        "id": "A-045-AS1",
        "step_id": "A-045-get1",
        "predicate": "Phone sai không lưu",
        "expected": {
          "phone": "{{baselineA.phone}}"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "human:A-045"
        ]
      },
      {
        "id": "A-045-AS2",
        "step_id": "A-045-get2",
        "predicate": "Đọc lại profile đúng dữ liệu yêu cầu",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "human:A-045"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "HUMAN",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "SV tự đề xuất scenario/expected/rationale; AI chỉ định dạng và tích hợp",
        "changed_fields": [
          "data",
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_extension": {
      "source_ref": "audit-evidence/live-conversation.md#m002360",
      "scenario_verbatim": "Cập nhật không hợp lệ, sau đó cập nhật hợp lệ.",
      "expected_verbatim": "Request sau cập nhật thành công.",
      "why_ai_missed_verbatim": "Chưa xét khả năng phục hồi sau rejection."
    }
  },
  {
    "id": "A-046",
    "title": "Gửi cùng request PUT hợp lệ hai lần.",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-BASIC"
    ],
    "risk_ids": [],
    "techniques": [
      "state-transition"
    ],
    "coverage_ids": [
      "human:A-046"
    ],
    "candidate_ids": [
      "A-046-C"
    ],
    "validity": "VALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-046-setup",
        "order": 1,
        "action": "Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt."
      },
      {
        "id": "A-046-put1",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-046-get1",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      },
      {
        "id": "A-046-put2",
        "order": 4,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-046-get2",
        "order": 5,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355"
        }
      }
    ],
    "assertions": [
      {
        "id": "A-046-AS1",
        "step_id": "A-046-get1",
        "predicate": "Đọc lại profile đúng dữ liệu yêu cầu",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "human:A-046"
        ]
      },
      {
        "id": "A-046-AS2",
        "step_id": "A-046-get2",
        "predicate": "Đọc lại profile đúng dữ liệu yêu cầu",
        "expected": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-BASIC"
        ],
        "coverage_ids": [
          "human:A-046"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "HUMAN",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "SV tự đề xuất scenario/expected/rationale; AI chỉ định dạng và tích hợp",
        "changed_fields": [
          "data",
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_extension": {
      "source_ref": "audit-evidence/live-conversation.md#m002360",
      "scenario_verbatim": "Gửi cùng request PUT hợp lệ hai lần.",
      "expected_verbatim": "Giá trị profile sau hai lần cập nhật giống nhau.",
      "why_ai_missed_verbatim": "Chưa xét tính idempotency của dữ liệu profile."
    }
  },
  {
    "id": "A-047",
    "title": "Phone chứa khoảng trắng cuối chuỗi.",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [
      "A-PHONE"
    ],
    "risk_ids": [],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [
      "human:A-047"
    ],
    "candidate_ids": [
      "A-047-C"
    ],
    "validity": "INVALID",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "Võ Hữu Thắng Test A",
        "phone": "0912345678 ",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-047-setup",
        "order": 1,
        "action": "Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt."
      },
      {
        "id": "A-047-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "Võ Hữu Thắng Test A",
          "phone": "0912345678 ",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-047-read",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        }
      }
    ],
    "assertions": [
      {
        "id": "A-047-AS1",
        "step_id": "A-047-read",
        "predicate": "Phone lưu không chứa khoảng trắng cuối; reject giữ cũ hoặc normalize hợp lệ đều không bị ép fail",
        "expected": {
          "stored_phone_must_not_end_with": " "
        },
        "observation": null,
        "oracle_ids": [
          "OR-A-PHONE"
        ],
        "coverage_ids": [
          "human:A-047"
        ]
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "READY",
    "gap_ids": [],
    "ai_review_status": "AI_REVIEW_PASSED",
    "review_finding_ids": [],
    "origin": "HUMAN",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "SV tự đề xuất scenario/expected/rationale; AI chỉ định dạng và tích hợp",
        "changed_fields": [
          "data",
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_extension": {
      "source_ref": "audit-evidence/live-conversation.md#m002360",
      "scenario_verbatim": "Phone chứa khoảng trắng cuối chuỗi.",
      "expected_verbatim": "Không lưu phone chứa khoảng trắng.",
      "why_ai_missed_verbatim": "Chỉ xét khoảng trắng nội bộ, bỏ qua normalization."
    }
  },
  {
    "id": "A-048",
    "title": "Name chứa dấu nháy đơn, ví dụ O'Connor.",
    "operation_ids": [
      "API-A"
    ],
    "design_basis": "SPEC",
    "requirement_ids": [],
    "risk_ids": [
      "RISK-INPUT"
    ],
    "techniques": [
      "domain"
    ],
    "coverage_ids": [
      "human:A-048"
    ],
    "candidate_ids": [
      "A-048-C"
    ],
    "validity": "UNKNOWN",
    "preconditions": [
      "Fixture độc lập, baseline A/B, tokens private, role=user",
      "Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả"
    ],
    "data": {
      "body": {
        "name": "O'Connor",
        "phone": "0912345678",
        "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
      },
      "actor": "A",
      "query": ""
    },
    "steps": [
      {
        "id": "A-048-setup",
        "order": 1,
        "action": "Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt."
      },
      {
        "id": "A-048-put",
        "order": 2,
        "method": "PUT",
        "path": "/api/users/me",
        "auth": "A",
        "headers": {
          "X-Student-Id": "23120355",
          "Content-Type": "application/json"
        },
        "body": {
          "name": "O'Connor",
          "phone": "0912345678",
          "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
        }
      },
      {
        "id": "A-048-read",
        "order": 3,
        "method": "GET",
        "path": "/api/users/me",
        "auth": "A_original_valid",
        "headers": {
          "X-Student-Id": "23120355"
        }
      }
    ],
    "assertions": [
      {
        "id": "A-048-AS1",
        "step_id": "A-048-read",
        "predicate": "Nếu đặc tả cho phép thì phải bảo toàn dấu nháy đơn; hiện chưa có quy tắc đủ để gán verdict",
        "expected": null,
        "observation": null,
        "oracle_ids": [
          "OR-OBS"
        ],
        "coverage_ids": []
      }
    ],
    "cleanup": [
      "Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp"
    ],
    "readiness": "NEEDS_CLARIFICATION",
    "gap_ids": [
      "G-LENGTH",
      "G-PRESENCE"
    ],
    "ai_review_status": "NEEDS_CLARIFICATION",
    "review_finding_ids": [],
    "origin": "HUMAN",
    "human_review": {
      "verdict": null,
      "reason": null,
      "correction": null,
      "source_ref": null
    },
    "revision_history": [
      {
        "version": 2,
        "author": "AI",
        "source_ref": "audit-evidence/live-conversation.md#m002360",
        "reason": "SV tự đề xuất scenario/expected/rationale; AI chỉ định dạng và tích hợp",
        "changed_fields": [
          "data",
          "steps",
          "assertions"
        ]
      }
    ],
    "actual": null,
    "execution_status": "Not Run",
    "evidence": [],
    "bug_links": [],
    "human_extension": {
      "source_ref": "audit-evidence/live-conversation.md#m002360",
      "scenario_verbatim": "Name chứa dấu nháy đơn, ví dụ `O'Connor`.",
      "expected_verbatim": "Lưu và đọc lại đúng giá trị nếu đặc tả cho phép.",
      "why_ai_missed_verbatim": "Tập trung vào SQL injection, bỏ qua ký tự đặc biệt trong dữ liệu thông thường."
    }
  }
]

````

## api-tests/API-A/coverage-matrix.md

````text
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

````

## api-tests/API-A/human-integration-validation.json

````text
{
  "verdict_counts": {
    "VALID": 25,
    "INVALID": 0,
    "INCOMPLETE": 17
  },
  "human_cases": 6,
  "canonical_and_history": {
    "errors": [],
    "designed": {
      "numerator": 28,
      "denominator": 28,
      "percent": 100
    },
    "requirementCoverage": [
      {
        "id": "A-BASIC",
        "status": "FULL"
      },
      {
        "id": "A-PHONE",
        "status": "FULL"
      },
      {
        "id": "A-OWN",
        "status": "FULL"
      },
      {
        "id": "A-ROLE",
        "status": "FULL"
      },
      {
        "id": "A-AUTH",
        "status": "FULL"
      },
      {
        "id": "A-SQL",
        "status": "UNCOVERED"
      }
    ],
    "clarification": [
      "schema:success",
      "schema:rejection",
      "security:parameterization-proof",
      "human:A-048"
    ],
    "executed": 0,
    "verified": 0
  },
  "all_requests_student_header": true,
  "execution_count": 0
}

````

## tools/prepare-expired-token.mjs

````text
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

// Fixture preparation only: never imports/starts the SUT or sends an HTTP request.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = await fs.readFile(path.join(root, '.local/sut/backend/server.js'), 'utf8');
const originalSource = await fs.readFile(path.join(root, 'eshop-sut/backend/server.js'), 'utf8');
if (source !== originalSource) throw new Error('Runtime server differs from original source');
const literal = source.match(/const\s+SECRET_KEY\s*=\s*(['"])([^'"\r\n\\]+)\1\s*;/);
if (!literal) throw new Error('Unsupported key configuration; no fixture generated');
const privateFixture = JSON.parse(await fs.readFile(path.join(root, '.local/fixtures.private.json'), 'utf8'));
const require = createRequire(path.join(root, '.local/sut/backend/package.json'));
const jwt = require('jsonwebtoken');
const original = jwt.verify(privateFixture.userA.token, literal[2], { ignoreExpiration: true });
const algorithm = jwt.decode(privateFixture.userA.token, { complete: true }).header.alg;
if (algorithm !== 'HS256') throw new Error('Unsupported fixture algorithm');
const now = Math.floor(Date.now() / 1000);
const payload = { ...original, iat: now - 3600, exp: now - 60 };
const token = jwt.sign(payload, literal[2], { algorithm });
const decoded = jwt.verify(token, literal[2], { algorithms: [algorithm], ignoreExpiration: true });
let expired = false;
try { jwt.verify(token, literal[2], { algorithms: [algorithm] }); }
catch (error) { if (error.name !== 'TokenExpiredError') throw error; expired = true; }
if (!expired || decoded.id !== original.id) throw new Error('Fixture check failed');
await fs.writeFile(path.join(root, '.local/expired-token.private.json'), JSON.stringify({ token, instanceId: privateFixture.instanceId, exp: payload.exp }, null, 2) + '\n');
const result = { recordedAt: new Date().toISOString(), purpose: 'A-029 fixture; offline verification only',
  signatureVerified: true, expiredVerified: true, actorMatchesUserA: true, algorithm,
  exp: payload.exp, sutFileSha256: createHash('sha256').update(source).digest('hex'),
  privatePath: '.local/expired-token.private.json', tokenPublished: false, httpRequests: 0,
  limitation: 'Does not prove SUT rejects expired tokens; regenerate after fixture reset/key change.' };
await fs.mkdir(path.join(root, 'evidence/api-a'), { recursive: true });
await fs.writeFile(path.join(root, 'evidence/api-a/expired-token-fixture.json'), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));

````

## evidence/api-a/expired-token-fixture.json

````text
{
  "recordedAt": "2026-12-08T16:28:54.687Z",
  "purpose": "A-029 fixture; offline verification only",
  "signatureVerified": true,
  "expiredVerified": true,
  "actorMatchesUserA": true,
  "algorithm": "HS256",
  "exp": 1796747274,
  "sutFileSha256": "e2263811a1690a63a7dbb4446c3fd33fb87f50d073d9f8cdfab7083a52f5e8ed",
  "privatePath": ".local/expired-token.private.json",
  "tokenPublished": false,
  "httpRequests": 0,
  "limitation": "Does not prove SUT rejects expired tokens; regenerate after fixture reset/key change."
}

````

## docs/phase-03-api-a-handover.md

````text
# API-A — Sau human audit và human extension

Đã ghi review đủ 42 case AI: **25 VALID, 0 INVALID, 17 INCOMPLETE**. Đã tích hợp **6 case HUMAN A-043–A-048**, kèm lý do AI bỏ sót. Tổng 48 case, tất cả Not Run. API-B/C chưa bắt đầu; chưa commit/push các chặng API-A.

## Đã áp dụng

- Giữ nguyên verdict/lý do của SV, không đổi origin AI khi HUMAN yêu cầu sửa.
- A-014 đổi phone thành `0٩١٢٣٤٥٦٧٨`: đầu ASCII `0`, phần sau Unicode digits. Policy Unicode vẫn chưa được xác nhận.
- A-029 có fixture expired đúng chữ ký trong `.local/expired-token.private.json`. [Metadata bằng chứng](../evidence/api-a/expired-token-fixture.json) chỉ xác minh offline, không gọi API hoặc sửa SUT. Token/key không được công khai. Chưa chứng minh server reject token.
- Không tự nâng 17 INCOMPLETE thành VALID. Type/null/missing/empty, max length, partial update, email API và response schema vẫn là gaps; không tự biến đề xuất làm rõ thành business rule đã xác nhận.
- A-043 positive ownership B; A-044 thiếu JWT + phone sai; A-045 invalid→valid; A-046 cùng PUT lặp lại; A-047 trailing-space; A-048 ordinary apostrophe. Giữ nguồn HUMAN và lý do bỏ sót.
- A-047 cho phép reject giữ cũ hoặc normalize hợp lệ, miễn không lưu phone còn trailing-space; không tự chọn HTTP status. A-048 giữ expected có điều kiện và readiness NEEDS_CLARIFICATION.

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

AI readiness hiện 31 READY, 17 NEEDS_CLARIFICATION. Trong 31 READY có A-029 vẫn giữ human INCOMPLETE sau sửa fixture. Tập chưa cần đánh giá lại gồm 25 AI đã VALID và 5 case HUMAN có oracle rõ; A-048 giữ riêng là conditional probe. Đây không phải số case đã pass.

Chưa chạy HTTP, tạo collection/Newman results, CI hoặc bug Issues. Khi execution phải khai báo scope/exclusions và giữ gap/incomplete trong coverage, không âm thầm loại case hoặc nhận full suite đạt. Giữ commit riêng analysis → generation → human audit → extension → execution; thao tác Git khi được giao.

````


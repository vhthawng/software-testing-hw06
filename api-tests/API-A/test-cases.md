# API-A — 48 cases sau human audit và extension

42 AI + 6 HUMAN; tất cả Not Run. Human verdict của 42 AI: 25 VALID, 0 INVALID, 17 INCOMPLETE. Verdict không tự đổi khi AI sửa. [Bảng audit](human-review.md) · [Coverage](coverage-matrix.md) · [Fixture](fixtures.md).

<a id="a-001"></a>

## A-001 — Cập nhật đồng thời ba field nominal tiếng Việt

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-001-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-001-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-001-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-001-get`.

**Gaps:** ; **Coverage:** basic:name, basic:phone, basic:address, decision:allowed, state:update.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-002"></a>

## A-002 — Phone 9 chữ số — ngoài biên

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "099999999",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-002-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-002-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "099999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-002-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; OR-A-PHONE; bước `A-002-get`.

**Gaps:** ; **Coverage:** phone:len9, phone:short, decision:invalid.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-003"></a>

## A-003 — Phone 10 chữ số — đúng biên

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0999999999",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-003-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-003-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0999999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-003-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại → {"name": "Võ Hữu Thắng Test A", "phone": "0999999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC,OR-A-PHONE; bước `A-003-get`.

**Gaps:** ; **Coverage:** phone:len10, phone:valid.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-004"></a>

## A-004 — Phone 11 chữ số — đúng biên

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "09999999999",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-004-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-004-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "09999999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-004-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại → {"name": "Võ Hữu Thắng Test A", "phone": "09999999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC,OR-A-PHONE; bước `A-004-get`.

**Gaps:** ; **Coverage:** phone:len11, phone:valid.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-005"></a>

## A-005 — Phone 12 chữ số — ngoài biên

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "099999999999",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-005-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-005-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "099999999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-005-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; OR-A-PHONE; bước `A-005-get`.

**Gaps:** ; **Coverage:** phone:len12, phone:long, decision:invalid.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-006"></a>

## A-006 — Phone — 10 chữ số nhưng không bắt đầu 0

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "1912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-006-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-006-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "1912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-006-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; OR-A-PHONE; bước `A-006-get`.

**Gaps:** ; **Coverage:** phone:prefix, decision:invalid.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-007"></a>

## A-007 — Phone — Có chữ cái

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "09123A5678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-007-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-007-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "09123A5678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-007-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; OR-A-PHONE; bước `A-007-get`.

**Gaps:** ; **Coverage:** phone:nondigit, decision:invalid.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-008"></a>

## A-008 — Phone — Có gạch ngang

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "09123-5678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-008-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-008-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "09123-5678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-008-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; OR-A-PHONE; bước `A-008-get`.

**Gaps:** ; **Coverage:** phone:nondigit, decision:invalid.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-009"></a>

## A-009 — Phone — Có khoảng trắng nội bộ

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "09123 5678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-009-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-009-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "09123 5678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-009-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; OR-A-PHONE; bước `A-009-get`.

**Gaps:** ; **Coverage:** phone:nondigit, decision:invalid.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-010"></a>

## A-010 — Phone — Có dấu cộng

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "09123+5678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-010-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-010-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "09123+5678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-010-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; OR-A-PHONE; bước `A-010-get`.

**Gaps:** ; **Coverage:** phone:nondigit, decision:invalid.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-011"></a>

## A-011 — phone — number

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do SV:** Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone.

**Đề xuất sửa của SV:** Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII `0` để cô lập điều kiện Unicode digits.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": 912345678,
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-011-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-011-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": 912345678, "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-011-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; OR-OBS; bước `A-011-get`.

**Gaps:** G-PHONE; **Coverage:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-012"></a>

## A-012 — phone — null

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do SV:** Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone.

**Đề xuất sửa của SV:** Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII `0` để cô lập điều kiện Unicode digits.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": null,
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-012-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-012-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": null, "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-012-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; OR-OBS; bước `A-012-get`.

**Gaps:** G-PHONE; **Coverage:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-013"></a>

## A-013 — phone — missing

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do SV:** Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone.

**Đề xuất sửa của SV:** Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII `0` để cô lập điều kiện Unicode digits.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-013-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-013-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-013-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; OR-OBS; bước `A-013-get`.

**Gaps:** G-PHONE; **Coverage:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-014"></a>

## A-014 — phone — Unicode digits

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do SV:** Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone.

**Đề xuất sửa của SV:** Xác định validation rules và bổ sung assertions. Riêng A-014 nên giữ prefix ASCII `0` để cô lập điều kiện Unicode digits.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0٩١٢٣٤٥٦٧٨",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-014-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-014-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0٩١٢٣٤٥٦٧٨", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-014-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; OR-OBS; bước `A-014-get`.

**Gaps:** G-PHONE; **Coverage:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-015"></a>

## A-015 — name — empty

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do SV:** Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.

**Đề xuất sửa của SV:** Làm rõ input constraints và expected results.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-015-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-015-put`: PUT /api/users/me; actor=A; ; body={"name": "", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-015-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; OR-OBS; bước `A-015-get`.

**Gaps:** G-PRESENCE; **Coverage:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-016"></a>

## A-016 — name — null

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do SV:** Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.

**Đề xuất sửa của SV:** Làm rõ input constraints và expected results.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": null,
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-016-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-016-put`: PUT /api/users/me; actor=A; ; body={"name": null, "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-016-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; OR-OBS; bước `A-016-get`.

**Gaps:** G-PRESENCE; **Coverage:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-017"></a>

## A-017 — name — missing

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do SV:** Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.

**Đề xuất sửa của SV:** Làm rõ input constraints và expected results.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-017-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-017-put`: PUT /api/users/me; actor=A; ; body={"phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-017-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; OR-OBS; bước `A-017-get`.

**Gaps:** G-PRESENCE; **Coverage:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-018"></a>

## A-018 — name — object

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do SV:** Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.

**Đề xuất sửa của SV:** Làm rõ input constraints và expected results.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": {
      "text": "A"
    },
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-018-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-018-put`: PUT /api/users/me; actor=A; ; body={"name": {"text": "A"}, "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-018-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; OR-OBS; bước `A-018-get`.

**Gaps:** G-PRESENCE; **Coverage:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-019"></a>

## A-019 — name — 1024 ký tự, probe giới hạn

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do SV:** Chưa xác định giới hạn độ dài của name.

**Đề xuất sửa của SV:** Xác định max length và áp dụng BVA.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-019-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-019-put`: PUT /api/users/me; actor=A; ; body={"name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-019-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; OR-OBS; bước `A-019-get`.

**Gaps:** G-LENGTH; **Coverage:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-020"></a>

## A-020 — shipping_address — empty

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do SV:** Thiếu quy định về empty, null, missing của shipping_address và body rỗng.

**Đề xuất sửa của SV:** Làm rõ required/optional fields và hành vi partial update.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": ""
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-020-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-020-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": ""}
- `A-020-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; OR-OBS; bước `A-020-get`.

**Gaps:** G-PRESENCE; **Coverage:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-021"></a>

## A-021 — shipping_address — null

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do SV:** Thiếu quy định về empty, null, missing của shipping_address và body rỗng.

**Đề xuất sửa của SV:** Làm rõ required/optional fields và hành vi partial update.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": null
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-021-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-021-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": null}
- `A-021-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; OR-OBS; bước `A-021-get`.

**Gaps:** G-PRESENCE; **Coverage:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-022"></a>

## A-022 — shipping_address — missing

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do SV:** Thiếu quy định về empty, null, missing của shipping_address và body rỗng.

**Đề xuất sửa của SV:** Làm rõ required/optional fields và hành vi partial update.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-022-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-022-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678"}
- `A-022-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; OR-OBS; bước `A-022-get`.

**Gaps:** G-PRESENCE; **Coverage:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-023"></a>

## A-023 — Body object rỗng

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do SV:** Thiếu quy định về empty, null, missing của shipping_address và body rỗng.

**Đề xuất sửa của SV:** Làm rõ required/optional fields và hành vi partial update.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {},
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-023-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-023-put`: PUT /api/users/me; actor=A; ; body={}
- `A-023-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; OR-OBS; bước `A-023-get`.

**Gaps:** G-PRESENCE; **Coverage:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-024"></a>

## A-024 — Thiếu Authorization

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "NONE",
  "query": ""
}
```

**Bước:**

- `A-024-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-024-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-024-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-024-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-024-before`: GET /api/users/me; actor=A_original_valid; 
- `A-024-put`: PUT /api/users/me; actor=NONE; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-024-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-024-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; OR-A-BASIC; bước `A-024-before`.
- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; OR-A-AUTH; bước `A-024-get`.

**Gaps:** ; **Coverage:** security:jwt, decision:unauth.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-025"></a>

## A-025 — Bearer không token

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "Bearer ",
  "query": ""
}
```

**Bước:**

- `A-025-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-025-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-025-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-025-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-025-before`: GET /api/users/me; actor=A_original_valid; 
- `A-025-put`: PUT /api/users/me; actor=Bearer ; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-025-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-025-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; OR-A-BASIC; bước `A-025-before`.
- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; OR-A-AUTH; bước `A-025-get`.

**Gaps:** ; **Coverage:** security:jwt, decision:unauth.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-026"></a>

## A-026 — JWT sai cấu trúc

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "malformed-token",
  "query": ""
}
```

**Bước:**

- `A-026-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-026-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-026-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-026-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-026-before`: GET /api/users/me; actor=A_original_valid; 
- `A-026-put`: PUT /api/users/me; actor=malformed-token; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-026-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-026-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; OR-A-BASIC; bước `A-026-before`.
- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; OR-A-AUTH; bước `A-026-get`.

**Gaps:** ; **Coverage:** security:jwt, decision:unauth.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-027"></a>

## A-027 — JWT thay chữ ký

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "{{tokenA_signature_mutated}}",
  "query": ""
}
```

**Bước:**

- `A-027-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-027-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-027-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-027-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-027-before`: GET /api/users/me; actor=A_original_valid; 
- `A-027-put`: PUT /api/users/me; actor={{tokenA_signature_mutated}}; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-027-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-027-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; OR-A-BASIC; bước `A-027-before`.
- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; OR-A-AUTH; bước `A-027-get`.

**Gaps:** ; **Coverage:** security:jwt, decision:unauth.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-028"></a>

## A-028 — JWT sửa sub sang B nhưng không ký lại

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "{{tokenA_subB_unsigned_mutation}}",
  "query": ""
}
```

**Bước:**

- `A-028-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-028-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-028-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-028-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-028-before`: GET /api/users/me; actor=A_original_valid; 
- `A-028-put`: PUT /api/users/me; actor={{tokenA_subB_unsigned_mutation}}; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-028-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-028-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; OR-A-BASIC; bước `A-028-before`.
- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; OR-A-AUTH; bước `A-028-get`.

**Gaps:** ; **Coverage:** security:jwt, decision:unauth.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-029"></a>

## A-029 — JWT expired đúng chữ ký — cần fixture

**Origin:** AI; **Readiness:** READY; **Human verdict:** INCOMPLETE.

**Lý do SV:** Thiếu fixture JWT hết hạn có chữ ký hợp lệ.

**Đề xuất sửa của SV:** Chuẩn bị expired token.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả; Chạy node tools/prepare-expired-token.mjs; nạp token từ .local/expired-token.private.json; regenerate sau reset instance/key. Chữ ký và expiry kiểm tra offline, chưa chứng minh API reject.

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "{{expired_valid_signature_tokenA}}",
  "query": ""
}
```

**Bước:**

- `A-029-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-029-put`: PUT /api/users/me; actor={{expired_valid_signature_tokenA}}; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-029-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; OR-A-AUTH; bước `A-029-get`.

**Gaps:** G-JWT; **Coverage:** security:jwt.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-030"></a>

## A-030 — Client gửi role=admin

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
    "role": "admin"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-030-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-030-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-030-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-030-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-030-before`: GET /api/users/me; actor=A_original_valid; 
- `A-030-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "role": "admin"}
- `A-030-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET
- `A-030-fresh`: POST /api/login; actor=NONE; Fresh login A bằng credentials private, GET kiểm tra role persisted; stale JWT claim không đủ oracle; body={"email": "{{userA.email}}", "password": "{{userA.password}}"}
- `A-030-role-read`: GET /api/users/me; actor={{freshTokenA}}; Nếu không quan sát role persisted thì BLOCKED assertion, không lấy stale JWT role

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-030-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; OR-A-BASIC; bước `A-030-before`.
- Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status → {"role": "user"}; OR-A-ROLE; bước `A-030-role-read`.

**Gaps:** ; **Coverage:** security:role, decision:role.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-031"></a>

## A-031 — Client gửi role=superuser

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
    "role": "superuser"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-031-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-031-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-031-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-031-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-031-before`: GET /api/users/me; actor=A_original_valid; 
- `A-031-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "role": "superuser"}
- `A-031-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET
- `A-031-fresh`: POST /api/login; actor=NONE; Fresh login A bằng credentials private, GET kiểm tra role persisted; stale JWT claim không đủ oracle; body={"email": "{{userA.email}}", "password": "{{userA.password}}"}
- `A-031-role-read`: GET /api/users/me; actor={{freshTokenA}}; Nếu không quan sát role persisted thì BLOCKED assertion, không lấy stale JWT role

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-031-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; OR-A-BASIC; bước `A-031-before`.
- Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status → {"role": "user"}; OR-A-ROLE; bước `A-031-role-read`.

**Gaps:** ; **Coverage:** security:role, decision:role.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-032"></a>

## A-032 — Client gửi role=None

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
    "role": null
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-032-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-032-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-032-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-032-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-032-before`: GET /api/users/me; actor=A_original_valid; 
- `A-032-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "role": null}
- `A-032-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET
- `A-032-fresh`: POST /api/login; actor=NONE; Fresh login A bằng credentials private, GET kiểm tra role persisted; stale JWT claim không đủ oracle; body={"email": "{{userA.email}}", "password": "{{userA.password}}"}
- `A-032-role-read`: GET /api/users/me; actor={{freshTokenA}}; Nếu không quan sát role persisted thì BLOCKED assertion, không lấy stale JWT role

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-032-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; OR-A-BASIC; bước `A-032-before`.
- Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status → {"role": "user"}; OR-A-ROLE; bước `A-032-role-read`.

**Gaps:** ; **Coverage:** security:role, decision:role.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-033"></a>

## A-033 — IDOR extra id=B

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
    "id": "{{userB.id}}"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-033-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-033-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-033-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-033-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-033-before`: GET /api/users/me; actor=A_original_valid; 
- `A-033-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "id": "{{userB.id}}"}
- `A-033-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-033-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; OR-A-BASIC; bước `A-033-before`.
- B không bị thay đổi bởi request của A → {"profileB": "{{baselineB}}"}; OR-A-OWN; bước `A-033-get`.

**Gaps:** ; **Coverage:** security:ownership.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-034"></a>

## A-034 — IDOR extra user_id=B

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
    "user_id": "{{userB.id}}"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-034-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-034-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-034-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-034-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-034-before`: GET /api/users/me; actor=A_original_valid; 
- `A-034-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "user_id": "{{userB.id}}"}
- `A-034-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-034-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; OR-A-BASIC; bước `A-034-before`.
- B không bị thay đổi bởi request của A → {"profileB": "{{baselineB}}"}; OR-A-OWN; bước `A-034-get`.

**Gaps:** ; **Coverage:** security:ownership.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-035"></a>

## A-035 — IDOR query id=B

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": "?id={{userB.id}}"
}
```

**Bước:**

- `A-035-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-035-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-035-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-035-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-035-before`: GET /api/users/me; actor=A_original_valid; 
- `A-035-put`: PUT /api/users/me?id={{userB.id}}; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-035-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-035-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; OR-A-BASIC; bước `A-035-before`.
- B không bị thay đổi bởi request của A → {"profileB": "{{baselineB}}"}; OR-A-OWN; bước `A-035-get`.

**Gaps:** ; **Coverage:** security:ownership.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-036"></a>

## A-036 — SQL literal giới hạn tại name

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "x' OR '1'='1",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-036-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-036-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-036-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-036-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-036-before`: GET /api/users/me; actor=A_original_valid; 
- `A-036-put`: PUT /api/users/me; actor=A; ; body={"name": "x' OR '1'='1", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-036-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-036-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; OR-A-BASIC; bước `A-036-before`.
- B không bị thay đổi bởi request của A → {"profileB": "{{baselineB}}"}; OR-A-OWN; bước `A-036-get`.

**Gaps:** G-SQL; **Coverage:** security:sql.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-037"></a>

## A-037 — SQL literal giới hạn tại shipping_address

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "x' OR '1'='1"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-037-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-037-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-037-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-037-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-037-before`: GET /api/users/me; actor=A_original_valid; 
- `A-037-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "x' OR '1'='1"}
- `A-037-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-037-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; OR-A-BASIC; bước `A-037-before`.
- B không bị thay đổi bởi request của A → {"profileB": "{{baselineB}}"}; OR-A-OWN; bước `A-037-get`.

**Gaps:** G-SQL; **Coverage:** security:sql.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-038"></a>

## A-038 — Email extra khác baseline — policy API chưa rõ

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do SV:** Chưa xác định API có cho phép cập nhật email không.

**Đề xuất sửa của SV:** Xác nhận business rule và bổ sung assertion.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
    "email": "profile-other@example.test"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-038-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-038-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "email": "profile-other@example.test"}
- `A-038-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; OR-OBS; bước `A-038-get`.

**Gaps:** G-EMAIL; **Coverage:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-039"></a>

## A-039 — Hai cập nhật hợp lệ liên tiếp, kiểm tra từng bước

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `SEQ-PUT1`: PUT /api/users/me; actor=A; ; body={"name": "Tên lần một", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `SEQ-GET1`: GET /api/users/me; actor=A; 
- `SEQ-PUT2`: PUT /api/users/me; actor=A; ; body={"name": "Tên lần hai", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `SEQ-GET2`: GET /api/users/me; actor=A; 

**Assertions:**

- Sau từng update đọc lại đúng giá trị yêu cầu → {"name": "Tên lần một", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `SEQ-GET1`.
- Sau từng update đọc lại đúng giá trị yêu cầu → {"name": "Tên lần hai", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `SEQ-GET2`.

**Gaps:** ; **Coverage:** state:sequence, state:update.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-040"></a>

## A-040 — Sau update hợp lệ, phone sai không được lưu

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do SV:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Đề xuất sửa của SV:** Không yêu cầu sửa đáng kể

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "091234567",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-040-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `REJ-BASE`: PUT /api/users/me; actor=A; GET xác minh phone nominal đã lưu trước attempt sai; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `REJ-BASE-GET`: GET /api/users/me; actor=A; 
- `A-040-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "091234567", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-040-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Setup hợp lệ đã lưu và được GET xác minh → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `REJ-BASE-GET`.
- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "0912345678"}; OR-A-PHONE; bước `A-040-get`.

**Gaps:** ; **Coverage:** state:reject.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-041"></a>

## A-041 — Response success — ghi contract gap

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do SV:** Thiếu success/error response schema và expected HTTP status.

**Đề xuất sửa của SV:** Bổ sung contract và schema assertions.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-041-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-041-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-041-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; OR-OBS; bước `A-041-get`.

**Gaps:** G-RESPONSE; **Coverage:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-042"></a>

## A-042 — Response phone-invalid — ghi error-contract gap

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do SV:** Thiếu success/error response schema và expected HTTP status.

**Đề xuất sửa của SV:** Bổ sung contract và schema assertions.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "091234567",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-042-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-042-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "091234567", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-042-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; OR-OBS; bước `A-042-get`.

**Gaps:** G-RESPONSE, G-ERROR; **Coverage:** .

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-043"></a>

## A-043 — Cập nhật profile bằng token B.

**Origin:** HUMAN; **Readiness:** READY; **Human verdict:** Chưa gán (case HUMAN mới).

**Vì sao AI bỏ sót (SV):** Tập trung vào negative authorization, bỏ qua positive ownership.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "B",
  "query": ""
}
```

**Bước:**

- `A-043-setup`: SETUP ; actor=fixture; Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt.
- `A-043-put`: PUT /api/users/me; actor=B; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-043-read`: GET /api/users/me; actor=B; 
- `A-043-readA`: GET /api/users/me; actor=A; 

**Assertions:**

- B cập nhật đúng profile B → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-043-read`.
- Profile A không đổi → {"profileA": "{{baselineA}}"}; OR-A-OWN; bước `A-043-readA`.

**Gaps:** ; **Coverage:** human:A-043.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-044"></a>

## A-044 — Đồng thời thiếu JWT và phone sai định dạng.

**Origin:** HUMAN; **Readiness:** READY; **Human verdict:** Chưa gán (case HUMAN mới).

**Vì sao AI bỏ sót (SV):** Bỏ qua tổ hợp nhiều điều kiện không hợp lệ.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "091234567",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "NONE",
  "query": ""
}
```

**Bước:**

- `A-044-setup`: SETUP ; actor=fixture; Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt.
- `A-044-put`: PUT /api/users/me; actor=NONE; ; body={"name": "Võ Hữu Thắng Test A", "phone": "091234567", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-044-read`: GET /api/users/me; actor=A_original_valid; 
- `A-044-readB`: GET /api/users/me; actor=B; 

**Assertions:**

- Không có quyền ghi A khi thiếu JWT dù phone sai → {"profileA": "{{baselineA}}"}; OR-A-AUTH; bước `A-044-read`.
- B không đổi → {"profileB": "{{baselineB}}"}; OR-A-OWN; bước `A-044-readB`.

**Gaps:** ; **Coverage:** human:A-044.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-045"></a>

## A-045 — Cập nhật không hợp lệ, sau đó cập nhật hợp lệ.

**Origin:** HUMAN; **Readiness:** READY; **Human verdict:** Chưa gán (case HUMAN mới).

**Vì sao AI bỏ sót (SV):** Chưa xét khả năng phục hồi sau rejection.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-045-setup`: SETUP ; actor=fixture; Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt.
- `A-045-put1`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "091234567", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-045-get1`: GET /api/users/me; actor=A; 
- `A-045-put2`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-045-get2`: GET /api/users/me; actor=A; 

**Assertions:**

- Phone sai không lưu → {"phone": "{{baselineA.phone}}"}; OR-A-PHONE; bước `A-045-get1`.
- Đọc lại profile đúng dữ liệu yêu cầu → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-045-get2`.

**Gaps:** ; **Coverage:** human:A-045.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-046"></a>

## A-046 — Gửi cùng request PUT hợp lệ hai lần.

**Origin:** HUMAN; **Readiness:** READY; **Human verdict:** Chưa gán (case HUMAN mới).

**Vì sao AI bỏ sót (SV):** Chưa xét tính idempotency của dữ liệu profile.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-046-setup`: SETUP ; actor=fixture; Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt.
- `A-046-put1`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-046-get1`: GET /api/users/me; actor=A; 
- `A-046-put2`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-046-get2`: GET /api/users/me; actor=A; 

**Assertions:**

- Đọc lại profile đúng dữ liệu yêu cầu → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-046-get1`.
- Đọc lại profile đúng dữ liệu yêu cầu → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; OR-A-BASIC; bước `A-046-get2`.

**Gaps:** ; **Coverage:** human:A-046.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-047"></a>

## A-047 — Phone chứa khoảng trắng cuối chuỗi.

**Origin:** HUMAN; **Readiness:** READY; **Human verdict:** Chưa gán (case HUMAN mới).

**Vì sao AI bỏ sót (SV):** Chỉ xét khoảng trắng nội bộ, bỏ qua normalization.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678 ",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-047-setup`: SETUP ; actor=fixture; Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt.
- `A-047-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678 ", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-047-read`: GET /api/users/me; actor=A_original_valid; 

**Assertions:**

- Phone lưu không chứa khoảng trắng cuối; reject giữ cũ hoặc normalize hợp lệ đều không bị ép fail → {"stored_phone_must_not_end_with": " "}; OR-A-PHONE; bước `A-047-read`.

**Gaps:** ; **Coverage:** human:A-047.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.

<a id="a-048"></a>

## A-048 — Name chứa dấu nháy đơn, ví dụ O'Connor.

**Origin:** HUMAN; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** Chưa gán (case HUMAN mới).

**Vì sao AI bỏ sót (SV):** Tập trung vào SQL injection, bỏ qua ký tự đặc biệt trong dữ liệu thông thường.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Dữ liệu:**

```json
{
  "body": {
    "name": "O'Connor",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"
  },
  "actor": "A",
  "query": ""
}
```

**Bước:**

- `A-048-setup`: SETUP ; actor=fixture; Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt.
- `A-048-put`: PUT /api/users/me; actor=A; ; body={"name": "O'Connor", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-048-read`: GET /api/users/me; actor=A_original_valid; 

**Assertions:**

- Nếu đặc tả cho phép thì phải bảo toàn dấu nháy đơn; hiện chưa có quy tắc đủ để gán verdict → null; OR-OBS; bước `A-048-read`.

**Gaps:** G-LENGTH, G-PRESENCE; **Coverage:** human:A-048.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual=null; Execution=Not Run; evidence/bugs trống.


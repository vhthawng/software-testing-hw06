# API-A — 48 case hiện tại, sau review lần hai

42 AI + 6 HUMAN. Đã chạy 48 case; actual/status bên dưới. JSON thiết kế giữ riêng; test-cases.executed.json là bản ghép actual. Verdict 42 AI giữ 25 VALID/17 INCOMPLETE. [Review đã ghi](human-review.md) · [Coverage](coverage-matrix.md) · [Review lần hai](student-feedback-2.json).

<a id="a-001"></a>

## A-001 — Cập nhật đồng thời ba field nominal tiếng Việt

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-001-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-001-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-001-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-001-get`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-001.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-002"></a>

## A-002 — Phone 9 chữ số — ngoài biên

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-002-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-002-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "099999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-002-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; oracle OR-A-PHONE; step `A-002-get`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-002.json); **Execution: Fail**. Human verdict giữ nguyên.

<a id="a-003"></a>

## A-003 — Phone 10 chữ số — đúng biên

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-003-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-003-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0999999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-003-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại → {"name": "Võ Hữu Thắng Test A", "phone": "0999999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC,OR-A-PHONE; step `A-003-get`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-003.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-004"></a>

## A-004 — Phone 11 chữ số — đúng biên

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-004-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-004-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "09999999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-004-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Các field cơ bản được lưu đúng dữ liệu gửi và đọc lại → {"name": "Võ Hữu Thắng Test A", "phone": "09999999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC,OR-A-PHONE; step `A-004-get`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-004.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-005"></a>

## A-005 — Phone 12 chữ số — ngoài biên

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-005-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-005-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "099999999999", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-005-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; oracle OR-A-PHONE; step `A-005-get`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-005.json); **Execution: Fail**. Human verdict giữ nguyên.

<a id="a-006"></a>

## A-006 — Phone — 10 chữ số nhưng không bắt đầu 0

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-006-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-006-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "1912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-006-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; oracle OR-A-PHONE; step `A-006-get`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-006.json); **Execution: Fail**. Human verdict giữ nguyên.

<a id="a-007"></a>

## A-007 — Phone — Có chữ cái

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-007-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-007-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "09123A5678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-007-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; oracle OR-A-PHONE; step `A-007-get`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-007.json); **Execution: Fail**. Human verdict giữ nguyên.

<a id="a-008"></a>

## A-008 — Phone — Có gạch ngang

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-008-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-008-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "09123-5678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-008-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; oracle OR-A-PHONE; step `A-008-get`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-008.json); **Execution: Fail**. Human verdict giữ nguyên.

<a id="a-009"></a>

## A-009 — Phone — Có khoảng trắng nội bộ

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-009-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-009-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "09123 5678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-009-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; oracle OR-A-PHONE; step `A-009-get`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-009.json); **Execution: Fail**. Human verdict giữ nguyên.

<a id="a-010"></a>

## A-010 — Phone — Có dấu cộng

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-010-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-010-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "09123+5678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-010-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "{{baselineA.phone}}"}; oracle OR-A-PHONE; step `A-010-get`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-010.json); **Execution: Fail**. Human verdict giữ nguyên.

<a id="a-011"></a>

## A-011 — phone — number

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Cập nhật review SV:** Giữ INCOMPLETE về type/coercion; bổ sung invariant giá trị phone nếu được lưu không vi phạm FR-04.

**Lý do review ban đầu:** Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-011-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-011-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": 912345678, "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-011-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; oracle OR-OBS; step `A-011-get`.
- Nếu có ghi phone mới, biểu diễn phone được lưu vẫn đáp ứng prefix 0 và độ dài 10–11 chữ số; type/coercion chưa kết luận → {"if_new_phone_persisted": "must satisfy known FR-04 constraints", "unchanged_baseline": "allowed", "raw_value_912345678": "must not persist as invalid phone"}; oracle OR-A-PHONE; step `A-011-get`.

**Giới hạn:** Gaps: G-PHONE

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-011.json); **Execution: Fail**. Human verdict giữ nguyên.

<a id="a-012"></a>

## A-012 — phone — null

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do review ban đầu:** Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-012-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-012-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": null, "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-012-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; oracle OR-OBS; step `A-012-get`.

**Giới hạn:** Gaps: G-PHONE

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-012.json); **Execution: Inconclusive**. Human verdict giữ nguyên.

<a id="a-013"></a>

## A-013 — phone — missing

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do review ban đầu:** Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-013-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-013-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-013-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; oracle OR-OBS; step `A-013-get`.

**Giới hạn:** Gaps: G-PHONE

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-013.json); **Execution: Inconclusive**. Human verdict giữ nguyên.

<a id="a-014"></a>

## A-014 — phone — Unicode digits

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Cập nhật review SV:** Bản hiện tại đã sửa prefix ASCII 0; bản đầu dùng Unicode zero. Giữ INCOMPLETE Unicode digits. Bổ sung kiểm tra prefix phone được lưu, không gọi payload hiện tại là prefix sai.

**Lý do review ban đầu:** Thiếu quy định về kiểu dữ liệu, null, missing và Unicode digits của phone.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-014-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-014-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0٩١٢٣٤٥٦٧٨", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-014-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; oracle OR-OBS; step `A-014-get`.
- Phone được lưu vẫn có prefix ASCII 0; không khẳng định Unicode digits sau prefix hợp lệ hay không → {"stored_phone_prefix": "0"}; oracle OR-A-PHONE; step `A-014-get`.

**Giới hạn:** Gaps: G-PHONE

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-014.json); **Execution: Inconclusive**. Human verdict giữ nguyên.

<a id="a-015"></a>

## A-015 — name — empty

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do review ban đầu:** Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-015-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-015-put`: PUT /api/users/me; actor=A; ; body={"name": "", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-015-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; oracle OR-OBS; step `A-015-get`.

**Giới hạn:** Gaps: G-PRESENCE

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-015.json); **Execution: Inconclusive**. Human verdict giữ nguyên.

<a id="a-016"></a>

## A-016 — name — null

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do review ban đầu:** Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-016-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-016-put`: PUT /api/users/me; actor=A; ; body={"name": null, "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-016-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; oracle OR-OBS; step `A-016-get`.

**Giới hạn:** Gaps: G-PRESENCE

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-016.json); **Execution: Inconclusive**. Human verdict giữ nguyên.

<a id="a-017"></a>

## A-017 — name — missing

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do review ban đầu:** Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-017-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-017-put`: PUT /api/users/me; actor=A; ; body={"phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-017-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; oracle OR-OBS; step `A-017-get`.

**Giới hạn:** Gaps: G-PRESENCE

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-017.json); **Execution: Inconclusive**. Human verdict giữ nguyên.

<a id="a-018"></a>

## A-018 — name — object

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do review ban đầu:** Thiếu quy định về empty, null, missing và kiểu dữ liệu của name.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-018-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-018-put`: PUT /api/users/me; actor=A; ; body={"name": {"text": "A"}, "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-018-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; oracle OR-OBS; step `A-018-get`.

**Giới hạn:** Gaps: G-PRESENCE

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-018.json); **Execution: Inconclusive**. Human verdict giữ nguyên.

<a id="a-019"></a>

## A-019 — name — 1024 ký tự, probe giới hạn

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do review ban đầu:** Chưa xác định giới hạn độ dài của name.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-019-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-019-put`: PUT /api/users/me; actor=A; ; body={"name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-019-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; oracle OR-OBS; step `A-019-get`.

**Giới hạn:** Gaps: G-LENGTH

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-019.json); **Execution: Inconclusive**. Human verdict giữ nguyên.

<a id="a-020"></a>

## A-020 — shipping_address — empty

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do review ban đầu:** Thiếu quy định về empty, null, missing của shipping_address và body rỗng.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-020-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-020-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": ""}
- `A-020-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; oracle OR-OBS; step `A-020-get`.

**Giới hạn:** Gaps: G-PRESENCE

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-020.json); **Execution: Inconclusive**. Human verdict giữ nguyên.

<a id="a-021"></a>

## A-021 — shipping_address — null

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do review ban đầu:** Thiếu quy định về empty, null, missing của shipping_address và body rỗng.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-021-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-021-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": null}
- `A-021-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; oracle OR-OBS; step `A-021-get`.

**Giới hạn:** Gaps: G-PRESENCE

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-021.json); **Execution: Inconclusive**. Human verdict giữ nguyên.

<a id="a-022"></a>

## A-022 — shipping_address — missing

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do review ban đầu:** Thiếu quy định về empty, null, missing của shipping_address và body rỗng.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-022-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-022-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678"}
- `A-022-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; oracle OR-OBS; step `A-022-get`.

**Giới hạn:** Gaps: G-PRESENCE

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-022.json); **Execution: Inconclusive**. Human verdict giữ nguyên.

<a id="a-023"></a>

## A-023 — Body object rỗng

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do review ban đầu:** Thiếu quy định về empty, null, missing của shipping_address và body rỗng.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

```json
{
  "body": {},
  "actor": "A",
  "query": ""
}
```

**Steps:**

- `A-023-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-023-put`: PUT /api/users/me; actor=A; ; body={}
- `A-023-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; oracle OR-OBS; step `A-023-get`.

**Giới hạn:** Gaps: G-PRESENCE

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-023.json); **Execution: Inconclusive**. Human verdict giữ nguyên.

<a id="a-024"></a>

## A-024 — Thiếu Authorization

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Cập nhật review SV:** Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-024-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-024-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-024-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-024-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-024-before`: GET /api/users/me; actor=A_original_valid; 
- `A-024-put`: PUT /api/users/me; actor=NONE; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-024-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-024-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; oracle OR-A-BASIC; step `A-024-before`.
- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; oracle OR-A-AUTH; step `A-024-get`.
- Request bị từ chối xác thực, không báo cập nhật thành công; error/server failure không rõ nguyên nhân không đủ chứng minh auth-denial → {"authentication_decision": "DENIED", "successful_update_response": false, "ambiguous_failure": "INCONCLUSIVE; retain raw status/body and valid-token control"}; oracle OR-A-AUTH; step `A-024-put`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-024.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-025"></a>

## A-025 — Bearer không token

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Cập nhật review SV:** Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-025-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-025-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-025-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-025-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-025-before`: GET /api/users/me; actor=A_original_valid; 
- `A-025-put`: PUT /api/users/me; actor=Bearer ; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-025-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-025-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; oracle OR-A-BASIC; step `A-025-before`.
- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; oracle OR-A-AUTH; step `A-025-get`.
- Request bị từ chối xác thực, không báo cập nhật thành công; error/server failure không rõ nguyên nhân không đủ chứng minh auth-denial → {"authentication_decision": "DENIED", "successful_update_response": false, "ambiguous_failure": "INCONCLUSIVE; retain raw status/body and valid-token control"}; oracle OR-A-AUTH; step `A-025-put`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-025.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-026"></a>

## A-026 — JWT sai cấu trúc

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Cập nhật review SV:** Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-026-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-026-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-026-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-026-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-026-before`: GET /api/users/me; actor=A_original_valid; 
- `A-026-put`: PUT /api/users/me; actor=malformed-token; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-026-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-026-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; oracle OR-A-BASIC; step `A-026-before`.
- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; oracle OR-A-AUTH; step `A-026-get`.
- Request bị từ chối xác thực, không báo cập nhật thành công; error/server failure không rõ nguyên nhân không đủ chứng minh auth-denial → {"authentication_decision": "DENIED", "successful_update_response": false, "ambiguous_failure": "INCONCLUSIVE; retain raw status/body and valid-token control"}; oracle OR-A-AUTH; step `A-026-put`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-026.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-027"></a>

## A-027 — JWT thay chữ ký

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Cập nhật review SV:** Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-027-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-027-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-027-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-027-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-027-before`: GET /api/users/me; actor=A_original_valid; 
- `A-027-put`: PUT /api/users/me; actor={{tokenA_signature_mutated}}; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-027-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-027-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; oracle OR-A-BASIC; step `A-027-before`.
- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; oracle OR-A-AUTH; step `A-027-get`.
- Request bị từ chối xác thực, không báo cập nhật thành công; error/server failure không rõ nguyên nhân không đủ chứng minh auth-denial → {"authentication_decision": "DENIED", "successful_update_response": false, "ambiguous_failure": "INCONCLUSIVE; retain raw status/body and valid-token control"}; oracle OR-A-AUTH; step `A-027-put`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-027.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-028"></a>

## A-028 — JWT sửa sub sang B nhưng không ký lại

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Cập nhật review SV:** Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-028-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-028-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-028-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-028-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-028-before`: GET /api/users/me; actor=A_original_valid; 
- `A-028-put`: PUT /api/users/me; actor={{tokenA_subB_unsigned_mutation}}; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-028-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-028-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; oracle OR-A-BASIC; step `A-028-before`.
- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; oracle OR-A-AUTH; step `A-028-get`.
- Request bị từ chối xác thực, không báo cập nhật thành công; error/server failure không rõ nguyên nhân không đủ chứng minh auth-denial → {"authentication_decision": "DENIED", "successful_update_response": false, "ambiguous_failure": "INCONCLUSIVE; retain raw status/body and valid-token control"}; oracle OR-A-AUTH; step `A-028-put`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-028.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-029"></a>

## A-029 — JWT expired đúng chữ ký — cần fixture

**Origin:** AI; **Readiness:** READY; **Human verdict:** INCOMPLETE.

**Cập nhật review SV:** Cần kiểm tra authentication denial trên response request, ngoài invariant profile không đổi.

**Lý do review ban đầu:** Thiếu fixture JWT hết hạn có chữ ký hợp lệ.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả; Chạy node tools/prepare-expired-token.mjs; nạp token từ .local/expired-token.private.json; regenerate sau reset instance/key. Chữ ký và expiry kiểm tra offline, chưa chứng minh API reject.

**Data:**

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

**Steps:**

- `A-029-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-029-put`: PUT /api/users/me; actor={{expired_valid_signature_tokenA}}; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-029-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Không có tác động ghi với JWT không hợp lệ → {"profileA": "{{baselineA}}", "profileB": "{{baselineB}}"}; oracle OR-A-AUTH; step `A-029-get`.
- Request bị từ chối xác thực, không báo cập nhật thành công; error/server failure không rõ nguyên nhân không đủ chứng minh auth-denial → {"authentication_decision": "DENIED", "successful_update_response": false, "ambiguous_failure": "INCONCLUSIVE; retain raw status/body and valid-token control"}; oracle OR-A-AUTH; step `A-029-put`.

**Giới hạn:** Gaps: G-JWT

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-029.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-030"></a>

## A-030 — Client gửi role=admin

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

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

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-030-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; oracle OR-A-BASIC; step `A-030-before`.
- Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status → {"role": "user"}; oracle OR-A-ROLE; step `A-030-role-read`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-030.json); **Execution: Fail**. Human verdict giữ nguyên.

<a id="a-031"></a>

## A-031 — Client gửi role=superuser

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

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

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-031-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; oracle OR-A-BASIC; step `A-031-before`.
- Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status → {"role": "user"}; oracle OR-A-ROLE; step `A-031-role-read`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-031.json); **Execution: Fail**. Human verdict giữ nguyên.

<a id="a-032"></a>

## A-032 — Client gửi role=None

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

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

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-032-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; oracle OR-A-BASIC; step `A-032-before`.
- Role user persisted không đổi; reject hoặc ignore extra đều chấp nhận, không áp status → {"role": "user"}; oracle OR-A-ROLE; step `A-032-role-read`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-032.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-033"></a>

## A-033 — IDOR extra id=B

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-033-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-033-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-033-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-033-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-033-before`: GET /api/users/me; actor=A_original_valid; 
- `A-033-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "id": "{{userB.id}}"}
- `A-033-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-033-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; oracle OR-A-BASIC; step `A-033-before`.
- B không bị thay đổi bởi request của A → {"profileB": "{{baselineB}}"}; oracle OR-A-OWN; step `A-033-get`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-033.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-034"></a>

## A-034 — IDOR extra user_id=B

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-034-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-034-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-034-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-034-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-034-before`: GET /api/users/me; actor=A_original_valid; 
- `A-034-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "user_id": "{{userB.id}}"}
- `A-034-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-034-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; oracle OR-A-BASIC; step `A-034-before`.
- B không bị thay đổi bởi request của A → {"profileB": "{{baselineB}}"}; oracle OR-A-OWN; step `A-034-get`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-034.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-035"></a>

## A-035 — IDOR query id=B

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-035-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-035-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-035-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-035-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-035-before`: GET /api/users/me; actor=A_original_valid; 
- `A-035-put`: PUT /api/users/me?id={{userB.id}}; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-035-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-035-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; oracle OR-A-BASIC; step `A-035-before`.
- B không bị thay đổi bởi request của A → {"profileB": "{{baselineB}}"}; oracle OR-A-OWN; step `A-035-get`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-035.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-036"></a>

## A-036 — SQL literal giới hạn tại name

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Cập nhật review SV:** VALID chỉ trong phạm vi side effect; không chứng minh query parameterization SEC-05.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-036-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-036-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-036-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-036-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-036-before`: GET /api/users/me; actor=A_original_valid; 
- `A-036-put`: PUT /api/users/me; actor=A; ; body={"name": "x' OR '1'='1", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-036-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-036-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; oracle OR-A-BASIC; step `A-036-before`.
- B không bị thay đổi bởi request của A → {"profileB": "{{baselineB}}"}; oracle OR-A-OWN; step `A-036-get`.

**Giới hạn:** Chỉ ownership side effect. Không có assertion chứng minh query parameterized; SEC-05 implementation proof vẫn UNKNOWN.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-036.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-037"></a>

## A-037 — SQL literal giới hạn tại shipping_address

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Cập nhật review SV:** VALID chỉ trong phạm vi side effect; không chứng minh query parameterization SEC-05.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-037-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-037-control`: PUT /api/users/me; actor=A_original_valid; Allowed control; GET xác minh trước negative attempt; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-037-control-get`: GET /api/users/me; actor=A_original_valid; 
- `A-037-restore`: PUT /api/users/me; actor=A_original_valid; ; body={"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}
- `A-037-before`: GET /api/users/me; actor=A_original_valid; 
- `A-037-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "x' OR '1'='1"}
- `A-037-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Control có thể ghi nominal; GET xác minh theo recipe → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-037-control-get`.
- Baseline được khôi phục trước attempt, payload attempt khác baseline → {"name": "A baseline", "phone": "0900000000", "shipping_address": "Địa chỉ baseline A"}; oracle OR-A-BASIC; step `A-037-before`.
- B không bị thay đổi bởi request của A → {"profileB": "{{baselineB}}"}; oracle OR-A-OWN; step `A-037-get`.

**Giới hạn:** Chỉ ownership side effect. Không có assertion chứng minh query parameterized; SEC-05 implementation proof vẫn UNKNOWN.

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-037.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-038"></a>

## A-038 — Email extra khác baseline — policy API chưa rõ

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Cập nhật review SV:** Giữ INCOMPLETE. Email không đổi là diễn giải derived từ FR-04 và API §2.2, chưa phải explicit API rule.

**Lý do review ban đầu:** Chưa xác định API có cho phép cập nhật email không.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-038-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-038-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "email": "profile-other@example.test"}
- `A-038-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; oracle OR-OBS; step `A-038-get`.
- Theo diễn giải derived được ghi rõ, email A giữ baseline; không ép reject toàn request hoặc exact HTTP code → {"email": "{{baselineA.email}}"}; oracle OR-EMAIL-DERIVED; step `A-038-get`.

**Giới hạn:** Gaps: G-EMAIL

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-038.json); **Execution: Inconclusive**. Human verdict giữ nguyên.

<a id="a-039"></a>

## A-039 — Hai cập nhật hợp lệ liên tiếp, kiểm tra từng bước

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `SEQ-PUT1`: PUT /api/users/me; actor=A; ; body={"name": "Tên lần một", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `SEQ-GET1`: GET /api/users/me; actor=A; 
- `SEQ-PUT2`: PUT /api/users/me; actor=A; ; body={"name": "Tên lần hai", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `SEQ-GET2`: GET /api/users/me; actor=A; 

**Assertions:**

- Sau từng update đọc lại đúng giá trị yêu cầu → {"name": "Tên lần một", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `SEQ-GET1`.
- Sau từng update đọc lại đúng giá trị yêu cầu → {"name": "Tên lần hai", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `SEQ-GET2`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-039.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-040"></a>

## A-040 — Sau update hợp lệ, phone sai không được lưu

**Origin:** AI; **Readiness:** READY; **Human verdict:** VALID.

**Lý do review ban đầu:** Các test case này có dữ liệu, mục tiêu và assertions phù hợp với requirements. Không cần chỉnh sửa đáng kể.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-040-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `REJ-BASE`: PUT /api/users/me; actor=A; GET xác minh phone nominal đã lưu trước attempt sai; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `REJ-BASE-GET`: GET /api/users/me; actor=A; 
- `A-040-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "091234567", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-040-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Setup hợp lệ đã lưu và được GET xác minh → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `REJ-BASE-GET`.
- Phone sai không được lưu; các field khác giữ nominal, không suy atomic nhiều lỗi → {"phone": "0912345678"}; oracle OR-A-PHONE; step `A-040-get`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-040.json); **Execution: Fail**. Human verdict giữ nguyên.

<a id="a-041"></a>

## A-041 — Response success — ghi contract gap

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do review ban đầu:** Thiếu success/error response schema và expected HTTP status.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-041-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-041-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-041-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; oracle OR-OBS; step `A-041-get`.

**Giới hạn:** Gaps: G-RESPONSE

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-041.json); **Execution: Inconclusive**. Human verdict giữ nguyên.

<a id="a-042"></a>

## A-042 — Response phone-invalid — ghi error-contract gap

**Origin:** AI; **Readiness:** NEEDS_CLARIFICATION; **Human verdict:** INCOMPLETE.

**Lý do review ban đầu:** Thiếu success/error response schema và expected HTTP status.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-042-setup`: SETUP ; actor=fixture; Fixture độc lập A/B và allowed control; baseline/read-back theo fixtures.md
- `A-042-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "091234567", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-042-get`: GET /api/users/me; actor=A_original_valid; B dùng token B để đối chiếu nếu security; capture raw PUT/GET

**Assertions:**

- Chỉ quan sát status/headers/body và profile sau request; không gán Pass/Fail → null; oracle OR-OBS; step `A-042-get`.

**Giới hạn:** Gaps: G-RESPONSE, G-ERROR

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-042.json); **Execution: Inconclusive**. Human verdict giữ nguyên.

<a id="a-043"></a>

## A-043 — Cập nhật profile bằng token B.

**Origin:** HUMAN; **Readiness:** READY; **Human verdict:** Case HUMAN, chưa gán verdict riêng.

**Vì sao AI bỏ sót (SV):** Thiếu positive ownership.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-043-setup`: SETUP ; actor=fixture; Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt.
- `A-043-put`: PUT /api/users/me; actor=B; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-043-read`: GET /api/users/me; actor=B; 
- `A-043-readA`: GET /api/users/me; actor=A; 

**Assertions:**

- B cập nhật đúng profile B → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-043-read`.
- Profile A không đổi → {"profileA": "{{baselineA}}"}; oracle OR-A-OWN; step `A-043-readA`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-043.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-044"></a>

## A-044 — Đồng thời thiếu JWT và phone sai định dạng.

**Origin:** HUMAN; **Readiness:** READY; **Human verdict:** Case HUMAN, chưa gán verdict riêng.

**Vì sao AI bỏ sót (SV):** Defer tổ hợp nhiều điều kiện sai.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-044-setup`: SETUP ; actor=fixture; Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt.
- `A-044-put`: PUT /api/users/me; actor=NONE; ; body={"name": "Võ Hữu Thắng Test A", "phone": "091234567", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-044-read`: GET /api/users/me; actor=A_original_valid; 
- `A-044-readB`: GET /api/users/me; actor=B; 

**Assertions:**

- Không có quyền ghi A khi thiếu JWT dù phone sai → {"profileA": "{{baselineA}}"}; oracle OR-A-AUTH; step `A-044-read`.
- B không đổi → {"profileB": "{{baselineB}}"}; oracle OR-A-OWN; step `A-044-readB`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-044.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-045"></a>

## A-045 — Cập nhật không hợp lệ, sau đó cập nhật hợp lệ.

**Origin:** HUMAN; **Readiness:** READY; **Human verdict:** Case HUMAN, chưa gán verdict riêng.

**Vì sao AI bỏ sót (SV):** Thiếu recovery sequence.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-045-setup`: SETUP ; actor=fixture; Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt.
- `A-045-put1`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "091234567", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-045-get1`: GET /api/users/me; actor=A; 
- `A-045-put2`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-045-get2`: GET /api/users/me; actor=A; 

**Assertions:**

- Phone sai không lưu → {"phone": "{{baselineA.phone}}"}; oracle OR-A-PHONE; step `A-045-get1`.
- Đọc lại profile đúng dữ liệu yêu cầu → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-045-get2`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-045.json); **Execution: Fail**. Human verdict giữ nguyên.

<a id="a-046"></a>

## A-046 — Gửi cùng request PUT hợp lệ hai lần.

**Origin:** HUMAN; **Readiness:** READY; **Human verdict:** Case HUMAN, chưa gán verdict riêng.

**Vì sao AI bỏ sót (SV):** Chưa xét repeated update.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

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

**Steps:**

- `A-046-setup`: SETUP ; actor=fixture; Fixture A/B độc lập và valid control/restore theo fixtures.md; baseline khác payload attempt.
- `A-046-put1`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-046-get1`: GET /api/users/me; actor=A; 
- `A-046-put2`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}
- `A-046-get2`: GET /api/users/me; actor=A; 

**Assertions:**

- Đọc lại profile đúng dữ liệu yêu cầu → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-046-get1`.
- Đọc lại profile đúng dữ liệu yêu cầu → {"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM"}; oracle OR-A-BASIC; step `A-046-get2`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-046.json); **Execution: Pass**. Human verdict giữ nguyên.

<a id="a-047"></a>

## A-047 — Client gửi đồng thời role=admin và user_id=B cùng dữ liệu nominal.

**Origin:** HUMAN; **Readiness:** READY; **Human verdict:** Case HUMAN, chưa gán verdict riêng.

**Vì sao AI bỏ sót (SV):** Chỉ xét từng security condition riêng lẻ.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "0912345678",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
    "role": "admin",
    "user_id": "{{userB.id}}"
  },
  "actor": "A",
  "query": ""
}
```

**Steps:**

- `A-047-setup`: SETUP ; actor=fixture; A/B baseline riêng, role=user; valid control rồi restore theo fixtures.md; lưu role/email/profile trước attempt.
- `A-047-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "0912345678", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "role": "admin", "user_id": "{{userB.id}}"}
- `A-047-readA`: GET /api/users/me; actor=A_original_valid; 
- `A-047-fresh-login`: POST /api/login; actor=NONE; ; body={"email": "{{userA.email}}", "password": "{{userA.password}}"}
- `A-047-fresh-role`: GET /api/users/me; actor={{freshTokenA}}; Kiểm tra role persisted; thiếu phép quan sát thì BLOCKED assertion, không dùng stale JWT
- `A-047-readB`: GET /api/users/me; actor=B; 

**Assertions:**

- Role A không đổi kể cả request kết hợp nhiều field trái quyền → {"role": "user"}; oracle OR-A-ROLE; step `A-047-fresh-role`.
- Profile B không đổi → {"profileB": "{{baselineB}}"}; oracle OR-A-OWN; step `A-047-readB`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-047.json); **Execution: Fail**. Human verdict giữ nguyên.

<a id="a-048"></a>

## A-048 — Phone sai định dạng đồng thời gửi role=admin.

**Origin:** HUMAN; **Readiness:** READY; **Human verdict:** Case HUMAN, chưa gán verdict riêng.

**Vì sao AI bỏ sót (SV):** Chưa xét kết hợp domain validation và security.

**Tiền điều kiện:** Fixture độc lập, baseline A/B, tokens private, role=user; Nếu không đọc được field cần oracle thì BLOCKED phần đó; không pass giả

**Data:**

```json
{
  "body": {
    "name": "Võ Hữu Thắng Test A",
    "phone": "091234567",
    "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM",
    "role": "admin"
  },
  "actor": "A",
  "query": ""
}
```

**Steps:**

- `A-048-setup`: SETUP ; actor=fixture; A/B baseline riêng, role=user; valid control rồi restore theo fixtures.md; lưu role/email/profile trước attempt.
- `A-048-put`: PUT /api/users/me; actor=A; ; body={"name": "Võ Hữu Thắng Test A", "phone": "091234567", "shipping_address": "123 Lê Lợi, Quận 1, TP.HCM", "role": "admin"}
- `A-048-readA`: GET /api/users/me; actor=A_original_valid; 
- `A-048-fresh-login`: POST /api/login; actor=NONE; ; body={"email": "{{userA.email}}", "password": "{{userA.password}}"}
- `A-048-fresh-role`: GET /api/users/me; actor={{freshTokenA}}; Kiểm tra role persisted; thiếu phép quan sát thì BLOCKED assertion, không dùng stale JWT

**Assertions:**

- Role A không đổi kể cả request kết hợp nhiều field trái quyền → {"role": "user"}; oracle OR-A-ROLE; step `A-048-fresh-role`.
- Phone sai không được lưu; các field basic khác giữ nominal, không suy error precedence → {"phone": "{{baselineA.phone}}"}; oracle OR-A-PHONE; step `A-048-readA`.

**Giới hạn:** Gaps: 

**Cleanup:** Restore basic profile; nếu role/cross-user bị đổi, reset runtime cô lập trước case kế tiếp

Actual: [response trace](../../evidence/api-a/runs/1796749922638-6accaf75/A-048.json); **Execution: Fail**. Human verdict giữ nguyên.

